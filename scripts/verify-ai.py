"""Optional independent validation of the TypeScript models. Needs NumPy and Node."""
import json
from pathlib import Path
import subprocess

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
FEATURES = {"identity": 3, "environment": 11, "geometry": 15}
OUTCOMES = ["charge", "gap"]
ROWS = json.loads((ROOT / "app/data/ai/tmqm.json").read_text(encoding="utf8"))
METAL = np.array([r[1] for r in ROWS])
POSITION = np.arange(len(ROWS)) % 120
RAW = np.array([r[3:] for r in ROWS], dtype=float)
X = np.column_stack([
    np.repeat([8, 9, 10, 11], 360),
    np.tile(np.repeat([4, 5, 6], 120), 4),
    RAW[:, :13],
])
Y = np.column_stack([RAW[:, 13], RAW[:, 14] * 27.211386245981])


def masks(metal, excluded):
    allowed = (METAL != metal) if excluded else np.ones(len(ROWS), dtype=bool)
    return (allowed & (POSITION < 72),
            allowed & (POSITION >= 72) & (POSITION < 96),
            (METAL == metal) & (POSITION >= 96))


def neighbor_reference():
    """Use an unsorted partial selection and matrix products, including ties."""
    for metal in np.unique(METAL):
        for excluded in (False, True):
            train, cal, test = masks(metal, excluded)
            idx = np.r_[np.flatnonzero(cal), np.flatnonzero(test)]
            n = cal.sum()
            for key, dim in FEATURES.items():
                fit = X[train, :dim]
                scales = fit.std(axis=0)
                delta = (X[idx, :dim][:, None, :] - fit) / np.where(scales > 0, scales, 1)
                dist2 = np.einsum("ijk,ijk->ij", delta, delta)
                for k in (1, 3, 5, 9, 15):
                    cutoff = np.partition(dist2, k - 1, axis=1)[:, k-1, None] + 1e-12
                    member = dist2 <= cutoff
                    prediction = (member @ Y[train]) / member.sum(axis=1, keepdims=True)
                    errors = np.abs(prediction - Y[idx])
                    radius = np.sort(errors[:n], axis=0)[int(np.ceil((n + 1) * .9)) - 1]
                    mae = errors[n:].mean(axis=0)
                    hits = (errors[n:] <= radius).sum(axis=0)
                    for j, target in enumerate(OUTCOMES):
                        yield (metal, excluded, key, target, k), [mae[j], radius[j], hits[j]]


def initial_weights(dim):
    """Repeat the lab's deterministic initialisation with Python integers."""
    seed = 723

    def uniform():
        nonlocal seed
        seed = (seed * 1664525 + 1013904223) % (2**32)
        return seed / (2**32) * 2 - 1

    w = np.array([[uniform() for _ in range(dim)] for _ in range(12)]).T
    v = np.array([uniform() for _ in range(12)])
    return [w * np.sqrt(6 / (dim + 12)), np.zeros(12), v * np.sqrt(6 / 13), np.zeros(1)]


def network_reference(metal, excluded, key, target):
    train, _, test = masks(metal, excluded)
    dim = FEATURES[key]
    j = OUTCOMES.index(target)
    fit = X[train, :dim]
    labels, ref = Y[train, j], Y[test, j]
    std = fit.std(0)
    std[std == 0] = 1
    query = (X[test, :dim] - fit.mean(0)) / std
    x = (fit - fit.mean(0)) / std
    y = (labels - labels.mean()) / labels.std()
    weights = initial_weights(dim)
    first = [np.zeros_like(w) for w in weights]
    second = [np.zeros_like(w) for w in weights]
    for epoch in range(121):
        w, b, v, c = weights
        hidden = np.tanh(x @ w + b)
        pred = hidden @ v + c
        if epoch in [0, 1, 10, 30, 60, 120]:
            yp = (np.tanh(query @ w + b) @ v + c) * labels.std() + labels.mean()
            yield (metal, excluded, key, target, epoch), [
                np.sqrt(np.mean((pred - y)**2)) * labels.std(),
                np.sqrt(np.mean((yp - ref)**2)), np.abs(yp - ref).mean(),
            ]
        if epoch == 120:
            break
        d = 2 * (pred - y) / y.size
        grad_h = np.outer(d, v) * (1 - hidden**2)
        gradients = [x.T @ grad_h, grad_h.sum(0), hidden.T @ d, d.sum()]
        for i, grad in enumerate(gradients):
            first[i] = first[i] * .9 + grad * .1
            second[i] = second[i] * .999 + grad**2 * .001
            a = first[i] / (1 - .9**(epoch + 1))
            z = second[i] / (1 - .999**(epoch + 1))
            weights[i] -= .02 * a / (np.sqrt(z) + 1e-8)


def policy_reference():
    """Solve for all 49 posterior means and variances directly with NumPy."""
    x, y = np.meshgrid(np.linspace(0, 1, 7), np.linspace(0, 1, 7))
    x, y = x.flatten(), y.flatten()
    scores = (9 + 6*x + 61*np.exp(-((x-.32)**2 + (y-.32)**2) / .085)
              + 83*np.exp(-((x-.80)**2 + (y-.71)**2) / .038))
    r2 = (x[:, None] - x)**2 + (y[:, None] - y)**2
    kernel = 24**2 * np.exp(-r2 / (2*.25**2))
    for beta in range(5):
        ids = [8, 12, 37, 40]
        for i in range(4, 12):
            cov = kernel[np.ix_(ids, ids)] + np.eye(i)
            gains = np.linalg.solve(cov, kernel[ids])
            mu = 30 + (scores[ids] - 30) @ gains
            sigma = np.sqrt(24**2 - (kernel[ids] * gains).sum(0))
            acquisition = mu + beta * sigma
            acquisition[ids] = -np.inf
            best = np.argmax(acquisition)
            yield (beta, i), [best, mu[best], sigma[best]]
            ids.append(best)


def check(name, rows, reference, size):
    actual = {tuple(r[:-3]): r[-3:] for r in rows}
    expected = dict(reference)
    if actual.keys() != expected.keys() or len(rows) != size or len(actual) != size:
        raise ValueError(f"Missing or duplicate results in {name}")
    delta = np.array([np.subtract(actual[k], expected[k]) for k in actual])
    np.testing.assert_allclose(delta, 0, atol=1e-9, rtol=0)
    print(f"{name} | {size} comparisons | max absolute error {np.max(np.abs(delta)):.3g}")


if __name__ == "__main__":
    result = subprocess.run(["node", "--experimental-strip-types", "scripts/ai-report.mjs"],
                            cwd=ROOT, stdout=subprocess.PIPE, check=True)
    report = json.loads(result.stdout)
    check("kNN and split conformal", report["neighbors"], neighbor_reference(), 720)
    networks = (row for m in ("Fe", "Pd", "Au", "Rh") for excluded in (False, True)
                for key in FEATURES for label in OUTCOMES
                for row in network_reference(m, excluded, key, label))
    check("Neural training", report["networks"], networks, 288)
    check("GP-UCB", report["policies"], policy_reference(), 40)
