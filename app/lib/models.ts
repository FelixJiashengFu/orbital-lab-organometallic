export type Occupation = 0 | 1 | 2;
export type FieldShape = "oct" | "tet" | "square";
export type FieldLevel = {
  label: string;
  occupation: Occupation[];
  // Energy relative to the barycentre in units of the geometry's own Δ.
  energy: number | null;
};

// Fill a degenerate level with one electron per orbital before pairing.
export function hund(size: number, electrons: number): Occupation[] {
  if (!Number.isInteger(electrons) || electrons < 0 || electrons > size * 2)
    throw new RangeError("Invalid subshell occupancy");
  return Array.from({ length: size }, (_, i) => i + size < electrons ? 2 : i < electrons ? 1 : 0);
}

export function fieldModel(d: number, shape: FieldShape, lowSpin: boolean) {
  if (!Number.isInteger(d) || d < 0 || d > 10) throw new RangeError("Use d⁰ to d¹⁰");
  const levels: FieldLevel[] = [];
  if (shape === "square") {
    // Strong tetragonal limit. The two inner levels can switch order.
    let left = d;
    for (const [label, size] of [["dxz, dyz", 2], ["dz²", 1], ["dxy", 1], ["dx²−y²", 1]] as const) {
      const n = Math.min(left, 2 * size);
      levels.unshift({ label, energy: null, occupation: hund(size, n) });
      left -= n;
    }
  } else {
    const oct = shape === "oct";
    const lowerSize = oct ? 3 : 2;
    const lower = oct && lowSpin
      ? Math.min(d, 6)
      : Math.min(d, lowerSize) + Math.min(Math.max(d - 5, 0), lowerSize);
    levels.push(
      { label: oct ? "e_g" : "t₂", energy: lowerSize / 5, occupation: hund(5 - lowerSize, d - lower) },
      { label: oct ? "t₂g" : "e", energy: -(5 - lowerSize) / 5, occupation: hund(lowerSize, lower) }
    );
  }
  const occupied = levels.flatMap(row => row.occupation);
  const unpaired = occupied.filter(n => n === 1).length;
  const pairs = occupied.filter(n => n === 2).length;
  const energy = levels.reduce((sum, row) =>
    sum + (row.energy ?? 0) * row.occupation.reduce<number>((n, e) => n + e, 0), 0);
  return {
    levels, unpaired, pairs, moment: Math.sqrt(unpaired * (unpaired + 2)),
    cfse: shape === "square" ? null : Math.round(10 * energy) / 10 || 0,
    extraPairs: pairs - Math.max(0, d - 5),
    strongJT: shape === "oct" && [1, 3].includes(levels[0].occupation.reduce<number>((s, n) => s + n, 0)),
  };
}

export const GAS_R = 8.31446261815324; // J mol⁻¹ K⁻¹
// Two parallel, irreversible, unimolecular pathways from a common state, κ=1.
export function competingRates(a: number, b: number, temperature: number) {
  if (![a, b, temperature].every(Number.isFinite) || temperature <= 0) throw new RangeError("Invalid activation model");
  const prefactor = 1.380649e-23 * temperature / 6.62607015e-34;
  const factor = 1000 / (GAS_R * temperature);
  const ratio = Math.exp((b - a) * factor);
  return {
    kA: prefactor * Math.exp(-a * factor),
    kB: prefactor * Math.exp(-b * factor),
    ratio, fractionA: 1 / (1 + Math.exp((a - b) * factor))
  };
}

// Local harmonic oscillator, nominal isotope masses in u, ν̃ in cm⁻¹.
export function carbonylMode(wavenumber: number, carbon: 12 | 13, oxygen: 16 | 18) {
  if (!Number.isFinite(wavenumber) || wavenumber <= 0) throw new RangeError("Positive wavenumber required");
  const reference = 12 * 16 / (12 + 16);
  const reducedMass = carbon * oxygen / (carbon + oxygen);
  const shifted = wavenumber * Math.sqrt(reference / reducedMass);
  const force = reference * 1.66053906892e-27 * (2 * Math.PI * 29979245800 * wavenumber) ** 2;
  return { shifted, reducedMass, force, delta: shifted - wavenumber };
}

export function betaGeometry(back: readonly string[], angle: number, open: boolean) {
  const distances = back.map((group, i) => group === "H"
    ? Math.abs(((angle + 120 * i) % 360 + 540) % 360 - 180) : Infinity);
  const distance = Math.min(...distances);
  // The tolerance is a visual aid, not a kinetic cutoff.
  const aligned = distance <= 15;
  return { distances, distance, aligned, allowed: open && aligned };
}
