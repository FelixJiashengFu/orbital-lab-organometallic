"use client";

import {
  Environment,
  Html,
  Lightformer,
  OrbitControls,
} from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Eye,
  EyeOff,
  Maximize2,
  Orbit,
  Pause,
  Play,
  RefreshCw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { PointGroup } from "../lib/pointGroup";
import React, { Component, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import type { ComplexDef, LigandSpec3D } from "../data/complexes";
import type { Lang } from "../lib/i18n";
import { primaryText } from "../lib/i18n";

type Vec3 = [number, number, number];

const CO2_UNBRIDGED_LIGANDS: LigandSpec3D[] = [
  // Left Co (pos [-1.18, 0, 0]): 1 axial + 3 equatorial staggered
  { kind: "co", label: "CO (ax)", pos: [-1.42, 0, 0], metalIndex: 0 },
  { kind: "co", label: "CO", pos: [0.22, 1.38, 0], metalIndex: 0 },
  { kind: "co", label: "CO", pos: [0.22, -0.69, 1.2], metalIndex: 0 },
  { kind: "co", label: "CO", pos: [0.22, -0.69, -1.2], metalIndex: 0 },
  // Right Co (pos [1.18, 0, 0]): 1 axial + 3 equatorial staggered 60 deg
  { kind: "co", label: "CO (ax)", pos: [1.42, 0, 0], metalIndex: 1 },
  { kind: "co", label: "CO", pos: [-0.22, -1.38, 0], metalIndex: 1 },
  { kind: "co", label: "CO", pos: [-0.22, 0.69, 1.2], metalIndex: 1 },
  { kind: "co", label: "CO", pos: [-0.22, 0.69, -1.2], metalIndex: 1 },
];

function computeBasis(normalVec: THREE.Vector3) {
  const up = normalVec.clone().normalize();
  const ref =
    Math.abs(up.y) < 0.9
      ? new THREE.Vector3(0, 1, 0)
      : new THREE.Vector3(1, 0, 0);
  const tangent1 = new THREE.Vector3().crossVectors(ref, up).normalize();
  const tangent2 = new THREE.Vector3().crossVectors(up, tangent1).normalize();
  return { up, tangent1, tangent2 };
}

function BondCylinder({
  from,
  to,
  radius = 0.052,
  color = "#7f9991",
  opacity = 1,
  order = 1,
}: {
  from: Vec3;
  to: Vec3;
  radius?: number;
  color?: string;
  opacity?: number;
  order?: 1 | 2 | 3;
}) {
  const { mid, len, quat, perp1, perp2 } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const dir = new THREE.Vector3().subVectors(b, a);
    const length = dir.length();
    const midpoint = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
    const unit = length > 1e-5 ? dir.clone().normalize() : new THREE.Vector3(0, 1, 0);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      unit,
    );
    const { tangent1, tangent2 } = computeBasis(unit);
    return {
      mid: [midpoint.x, midpoint.y, midpoint.z] as Vec3,
      len: length,
      quat: quaternion,
      perp1: tangent1,
      perp2: tangent2,
    };
  }, [from, to]);

  if (len < 1e-4) return null;

  if (order === 1) {
    return (
      <mesh position={mid} quaternion={quat}>
        <cylinderGeometry args={[radius, radius, len, 14]} />
        <meshStandardMaterial
          color={color}
          metalness={0.35}
          roughness={0.32}
          transparent={opacity < 1}
          opacity={opacity}
        />
      </mesh>
    );
  }

  const offsets: THREE.Vector3[] =
    order === 2
      ? [perp1.clone().multiplyScalar(0.068), perp1.clone().multiplyScalar(-0.068)]
      : [
          perp1.clone().multiplyScalar(0.078),
          perp1
            .clone()
            .multiplyScalar(-0.039)
            .add(perp2.clone().multiplyScalar(0.068)),
          perp1
            .clone()
            .multiplyScalar(-0.039)
            .add(perp2.clone().multiplyScalar(-0.068)),
        ];

  const subRadius = order === 2 ? radius * 0.72 : radius * 0.58;

  return (
    <group>
      {offsets.map((off, idx) => (
        <mesh
          key={idx}
          position={[mid[0] + off.x, mid[1] + off.y, mid[2] + off.z]}
          quaternion={quat}
        >
          <cylinderGeometry args={[subRadius, subRadius, len, 12]} />
          <meshStandardMaterial
            color={color}
            metalness={0.4}
            roughness={0.3}
            transparent={opacity < 1}
            opacity={opacity}
          />
        </mesh>
      ))}
    </group>
  );
}

function AtomSphere({
  pos,
  radius,
  color,
  metalness = 0.28,
  roughness = 0.25,
  scaleFactor = 1,
}: {
  pos: Vec3;
  radius: number;
  color: string;
  metalness?: number;
  roughness?: number;
  scaleFactor?: number;
}) {
  return (
    <mesh position={pos}>
      <sphereGeometry args={[radius * scaleFactor, 28, 28]} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
      />
    </mesh>
  );
}

function LabelPin({
  pos,
  text,
  accent = false,
  visible,
}: {
  pos: Vec3;
  text: string;
  accent?: boolean;
  visible: boolean;
}) {
  if (!visible || !text) return null;
  return (
    <Html
      position={pos}
      center
      distanceFactor={7.2}
      zIndexRange={[10, 0]}
      style={{ pointerEvents: "none" }}
    >
      <div className={`mol-pin ${accent ? "mol-pin-metal" : ""}`}>{text}</div>
    </Html>
  );
}

function AromaticRingLigand({
  metalPos,
  centerOffset,
  normal,
  sides,
  twist = 0,
  label,
  showLabels,
  showOrbitals,
  cpkScale,
}: {
  metalPos: Vec3;
  centerOffset: Vec3;
  normal: Vec3;
  sides: 5 | 6;
  twist?: number;
  label: string;
  showLabels: boolean;
  showOrbitals: boolean;
  cpkScale: number;
}) {
  const { center, carbons, hydrogens, ringQuat, labelPos } = useMemo(() => {
    const cPos = new THREE.Vector3(
      metalPos[0] + centerOffset[0],
      metalPos[1] + centerOffset[1],
      metalPos[2] + centerOffset[2],
    );
    const nVec = new THREE.Vector3(...normal).normalize();
    const { tangent1, tangent2 } = computeBasis(nVec);
    const rC = sides === 5 ? 0.78 : 0.88;
    const rH = sides === 5 ? 1.24 : 1.34;
    const cPts: Vec3[] = [];
    const hPts: Vec3[] = [];

    for (let i = 0; i < sides; i++) {
      const angle = twist + (i * Math.PI * 2) / sides;
      const radial = tangent1
        .clone()
        .multiplyScalar(Math.cos(angle))
        .add(tangent2.clone().multiplyScalar(Math.sin(angle)));
      const cp = cPos.clone().add(radial.clone().multiplyScalar(rC));
      const hp = cPos
        .clone()
        .add(radial.clone().multiplyScalar(rH))
        .add(nVec.clone().multiplyScalar(0.06));
      cPts.push([cp.x, cp.y, cp.z]);
      hPts.push([hp.x, hp.y, hp.z]);
    }

    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      nVec,
    );
    const lbl = cPos.clone().add(nVec.clone().multiplyScalar(0.55));
    return {
      center: [cPos.x, cPos.y, cPos.z] as Vec3,
      carbons: cPts,
      hydrogens: hPts,
      ringQuat: q,
      labelPos: [lbl.x, lbl.y, lbl.z] as Vec3,
    };
  }, [metalPos, centerOffset, normal, sides, twist]);

  return (
    <group>
      {/* Centroid coordination axis */}
      <BondCylinder
        from={metalPos}
        to={center}
        radius={0.03}
        color="#d8fa7c"
        opacity={0.45}
      />
      {/* Subtle η⁵ / η⁶ coordination rays to ring carbons */}
      {carbons.map((cPos, i) => (
        <BondCylinder
          key={`ray-${i}`}
          from={metalPos}
          to={cPos}
          radius={0.018}
          color="#9fe0d0"
          opacity={showOrbitals ? 0.48 : 0.2}
        />
      ))}
      {/* Aromatic π-cloud torus */}
      <mesh position={center} quaternion={ringQuat}>
        <torusGeometry args={[sides === 5 ? 0.48 : 0.56, showOrbitals ? 0.14 : 0.036, 16, 40]} />
        <meshStandardMaterial
          color={showOrbitals ? "#d8fa7c" : "#8dd7c0"}
          emissive={showOrbitals ? "#82b437" : "#224a3e"}
          emissiveIntensity={showOrbitals ? 0.5 : 0.2}
          transparent
          opacity={showOrbitals ? 0.42 : 0.65}
          roughness={0.25}
        />
      </mesh>
      {/* Ring carbons, C-C bonds, H atoms, C-H bonds */}
      {carbons.map((cPos, i) => {
        const nextC = carbons[(i + 1) % sides];
        const hPos = hydrogens[i];
        return (
          <group key={i}>
            <AtomSphere
              pos={cPos}
              radius={0.17}
              color="#3b4c47"
              metalness={0.22}
              roughness={0.35}
              scaleFactor={cpkScale}
            />
            <BondCylinder from={cPos} to={nextC} radius={0.058} color="#637b73" />
            <AtomSphere
              pos={hPos}
              radius={0.1}
              color="#e6efec"
              metalness={0.05}
              roughness={0.35}
              scaleFactor={cpkScale}
            />
            <BondCylinder from={cPos} to={hPos} radius={0.032} color="#9bb0a9" />
          </group>
        );
      })}
      <LabelPin pos={labelPos} text={label} visible={showLabels} />
    </group>
  );
}

function CarbonylLigand({
  metalPos,
  offset,
  label,
  showLabels,
  showOrbitals,
  cpkScale,
}: {
  metalPos: Vec3;
  offset: Vec3;
  label: string;
  showLabels: boolean;
  showOrbitals: boolean;
  cpkScale: number;
}) {
  const { cPos, oPos, lblPos, quat } = useMemo(() => {
    const m = new THREE.Vector3(...metalPos);
    const v = new THREE.Vector3(...offset);
    const dir = v.clone().normalize();
    const len = v.length();
    const c = m.clone().add(dir.clone().multiplyScalar(len * 0.66));
    const o = m.clone().add(dir.clone().multiplyScalar(len * 1.18));
    const l = m.clone().add(dir.clone().multiplyScalar(len * 1.48));
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir,
    );
    return {
      cPos: [c.x, c.y, c.z] as Vec3,
      oPos: [o.x, o.y, o.z] as Vec3,
      lblPos: [l.x, l.y, l.z] as Vec3,
      quat: q,
    };
  }, [metalPos, offset]);

  return (
    <group>
      <BondCylinder from={metalPos} to={cPos} radius={0.055} color="#7c968d" />
      <BondCylinder
        from={cPos}
        to={oPos}
        radius={0.048}
        color="#d0dad6"
        order={3}
      />
      <AtomSphere pos={cPos} radius={0.18} color="#3b4945" scaleFactor={cpkScale} />
      <AtomSphere
        pos={oPos}
        radius={0.21}
        color="#e2584c"
        metalness={0.18}
        roughness={0.28}
        scaleFactor={cpkScale}
      />
      {showOrbitals && (
        <mesh position={cPos} quaternion={quat}>
          <torusGeometry args={[0.29, 0.055, 12, 28]} />
          <meshStandardMaterial
            color="#d8fa7c"
            emissive="#98c93d"
            emissiveIntensity={0.45}
            transparent
            opacity={0.42}
          />
        </mesh>
      )}
      <LabelPin pos={lblPos} text={label} visible={showLabels} />
    </group>
  );
}

function BridgingCarbonylLigand({
  metalA,
  metalB,
  bridgePos,
  label,
  showLabels,
  cpkScale,
}: {
  metalA: Vec3;
  metalB: Vec3;
  bridgePos: Vec3;
  label: string;
  showLabels: boolean;
  cpkScale: number;
}) {
  const { oPos, lblPos } = useMemo(() => {
    const mid = new THREE.Vector3(
      (metalA[0] + metalB[0]) / 2,
      (metalA[1] + metalB[1]) / 2,
      (metalA[2] + metalB[2]) / 2,
    );
    const c = new THREE.Vector3(...bridgePos);
    const outDir = c.clone().sub(mid).normalize();
    const o = c.clone().add(outDir.clone().multiplyScalar(0.82));
    const l = c.clone().add(outDir.clone().multiplyScalar(1.26));
    return {
      oPos: [o.x, o.y, o.z] as Vec3,
      lblPos: [l.x, l.y, l.z] as Vec3,
    };
  }, [metalA, metalB, bridgePos]);

  return (
    <group>
      <BondCylinder from={metalA} to={bridgePos} radius={0.05} color="#a4bdb4" />
      <BondCylinder from={metalB} to={bridgePos} radius={0.05} color="#a4bdb4" />
      <BondCylinder from={bridgePos} to={oPos} radius={0.048} color="#d6e2de" order={2} />
      <AtomSphere pos={bridgePos} radius={0.18} color="#3b4945" scaleFactor={cpkScale} />
      <AtomSphere pos={oPos} radius={0.21} color="#e2584c" scaleFactor={cpkScale} />
      <LabelPin pos={lblPos} text={label} visible={showLabels} />
    </group>
  );
}

function AlkeneLigand({
  metalPos,
  offset,
  label,
  showLabels,
  showOrbitals,
  cpkScale,
}: {
  metalPos: Vec3;
  offset: Vec3;
  label: string;
  showLabels: boolean;
  showOrbitals: boolean;
  cpkScale: number;
}) {
  const { c1, c2, hPts, mid, lblPos, lobeQuat } = useMemo(() => {
    const m = new THREE.Vector3(...metalPos);
    const dir = new THREE.Vector3(...offset).normalize();
    const center = m.clone().add(new THREE.Vector3(...offset));
    // Alkene C=C axis is perpendicular to the PtCl3 plane (Y axis)
    const axis = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3().crossVectors(dir, axis).normalize();
    const halfCC = 0.52;
    const p1 = center.clone().add(axis.clone().multiplyScalar(halfCC));
    const p2 = center.clone().add(axis.clone().multiplyScalar(-halfCC));

    // Bent-back hydrogens (away from Pt along +dir)
    const hydrogens: [Vec3, Vec3][] = [
      [
        [p1.x, p1.y, p1.z],
        [
          p1.x + side.x * 0.44 + dir.x * 0.24 + axis.x * 0.22,
          p1.y + side.y * 0.44 + dir.y * 0.24 + axis.y * 0.22,
          p1.z + side.z * 0.44 + dir.z * 0.24 + axis.z * 0.22,
        ],
      ],
      [
        [p1.x, p1.y, p1.z],
        [
          p1.x - side.x * 0.44 + dir.x * 0.24 + axis.x * 0.22,
          p1.y - side.y * 0.44 + dir.y * 0.24 + axis.y * 0.22,
          p1.z - side.z * 0.44 + dir.z * 0.24 + axis.z * 0.22,
        ],
      ],
      [
        [p2.x, p2.y, p2.z],
        [
          p2.x + side.x * 0.44 + dir.x * 0.24 - axis.x * 0.22,
          p2.y + side.y * 0.44 + dir.y * 0.24 - axis.y * 0.22,
          p2.z + side.z * 0.44 + dir.z * 0.24 - axis.z * 0.22,
        ],
      ],
      [
        [p2.x, p2.y, p2.z],
        [
          p2.x - side.x * 0.44 + dir.x * 0.24 - axis.x * 0.22,
          p2.y - side.y * 0.44 + dir.y * 0.24 - axis.y * 0.22,
          p2.z - side.z * 0.44 + dir.z * 0.24 - axis.z * 0.22,
        ],
      ],
    ];

    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 0, 1),
      dir,
    );

    return {
      c1: [p1.x, p1.y, p1.z] as Vec3,
      c2: [p2.x, p2.y, p2.z] as Vec3,
      hPts: hydrogens,
      mid: [center.x, center.y, center.z] as Vec3,
      lblPos: [center.x, center.y + 1.05, center.z + 0.15] as Vec3,
      lobeQuat: q,
    };
  }, [metalPos, offset]);

  return (
    <group>
      {/* η²-coordination lines */}
      <BondCylinder from={metalPos} to={c1} radius={0.032} color="#9fe0d0" opacity={0.65} />
      <BondCylinder from={metalPos} to={c2} radius={0.032} color="#9fe0d0" opacity={0.65} />
      <BondCylinder from={metalPos} to={mid} radius={0.025} color="#d8fa7c" opacity={0.5} />
      {/* C=C double bond */}
      <BondCylinder from={c1} to={c2} radius={0.056} color="#9bb2aa" order={2} />
      <AtomSphere pos={c1} radius={0.19} color="#3b4945" scaleFactor={cpkScale} />
      <AtomSphere pos={c2} radius={0.19} color="#3b4945" scaleFactor={cpkScale} />
      {hPts.map(([c, h], idx) => (
        <group key={idx}>
          <BondCylinder from={c} to={h} radius={0.032} color="#a4b8b1" />
          <AtomSphere pos={h} radius={0.105} color="#ebf4f1" scaleFactor={cpkScale} />
        </group>
      ))}
      {/* Dewar-Chatt-Duncanson dπ -> π* orbital lobes */}
      {showOrbitals && (
        <group quaternion={lobeQuat}>
          <mesh position={[0, 0.44, 0.78]} scale={[0.26, 0.42, 0.56]}>
            <sphereGeometry args={[1, 20, 20]} />
            <meshStandardMaterial
              color="#d8fa7c"
              emissive="#88b82d"
              emissiveIntensity={0.4}
              transparent
              opacity={0.38}
            />
          </mesh>
          <mesh position={[0, -0.44, 0.78]} scale={[0.26, 0.42, 0.56]}>
            <sphereGeometry args={[1, 20, 20]} />
            <meshStandardMaterial
              color="#5eead4"
              emissive="#0f766e"
              emissiveIntensity={0.35}
              transparent
              opacity={0.38}
            />
          </mesh>
        </group>
      )}
      <LabelPin pos={lblPos} text={label} visible={showLabels} />
    </group>
  );
}

function PhosphineLigand({
  metalPos,
  offset,
  label,
  showLabels,
  showOrbitals,
  cpkScale,
}: {
  metalPos: Vec3;
  offset: Vec3;
  label: string;
  showLabels: boolean;
  showOrbitals: boolean;
  cpkScale: number;
}) {
  const { pPos, arylEnds, lblPos, conePos, coneQuat } = useMemo(() => {
    const m = new THREE.Vector3(...metalPos);
    const v = new THREE.Vector3(...offset);
    const dir = v.clone().normalize();
    const p = m.clone().add(v);
    const { tangent1, tangent2 } = computeBasis(dir);

    const ends: Vec3[] = [0, 1, 2].map((i) => {
      const ang = (i * Math.PI * 2) / 3 + 0.4;
      const radial = tangent1
        .clone()
        .multiplyScalar(Math.cos(ang))
        .add(tangent2.clone().multiplyScalar(Math.sin(ang)));
      const tip = p
        .clone()
        .add(dir.clone().multiplyScalar(0.55))
        .add(radial.clone().multiplyScalar(0.58));
      return [tip.x, tip.y, tip.z] as Vec3;
    });

    const lbl = p.clone().add(dir.clone().multiplyScalar(1.02));
    const coneCenter = m.clone().add(dir.clone().multiplyScalar(v.length() * 0.85));
    const q = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, -1, 0),
      dir,
    );

    return {
      pPos: [p.x, p.y, p.z] as Vec3,
      arylEnds: ends,
      lblPos: [lbl.x, lbl.y, lbl.z] as Vec3,
      conePos: [coneCenter.x, coneCenter.y, coneCenter.z] as Vec3,
      coneQuat: q,
    };
  }, [metalPos, offset]);

  return (
    <group>
      <BondCylinder from={metalPos} to={pPos} radius={0.056} color="#8ba39b" />
      <AtomSphere
        pos={pPos}
        radius={0.24}
        color="#f59e0b"
        metalness={0.28}
        roughness={0.25}
        scaleFactor={cpkScale}
      />
      {arylEnds.map((tip, i) => (
        <group key={i}>
          <BondCylinder from={pPos} to={tip} radius={0.036} color="#6c8079" />
          <AtomSphere
            pos={tip}
            radius={0.18}
            color="#50665e"
            metalness={0.15}
            roughness={0.42}
            scaleFactor={cpkScale}
          />
        </group>
      ))}
      {/* Tolman steric cone envelope when orbital/steric overlay is active */}
      {showOrbitals && (
        <mesh position={conePos} quaternion={coneQuat}>
          <coneGeometry args={[1.05, 1.85, 24, 1, true]} />
          <meshStandardMaterial
            color="#d8fa7c"
            transparent
            opacity={0.16}
            side={THREE.DoubleSide}
            wireframe
          />
        </mesh>
      )}
      <LabelPin pos={lblPos} text={label} visible={showLabels} />
    </group>
  );
}

function NHCLigand({
  metalPos,
  offset,
  label,
  showLabels,
  cpkScale,
}: {
  metalPos: Vec3;
  offset: Vec3;
  label: string;
  showLabels: boolean;
  cpkScale: number;
}) {
  const { cCarbene, n1, n2, cBack1, cBack2, mes1, mes2, lblPos } = useMemo(() => {
    const m = new THREE.Vector3(...metalPos);
    const v = new THREE.Vector3(...offset);
    const dir = v.clone().normalize();
    const c0 = m.clone().add(v);
    const { tangent1 } = computeBasis(dir);

    const nLeft = c0
      .clone()
      .add(dir.clone().multiplyScalar(0.45))
      .add(tangent1.clone().multiplyScalar(0.42));
    const nRight = c0
      .clone()
      .add(dir.clone().multiplyScalar(0.45))
      .add(tangent1.clone().multiplyScalar(-0.42));
    const bLeft = c0
      .clone()
      .add(dir.clone().multiplyScalar(0.96))
      .add(tangent1.clone().multiplyScalar(0.28));
    const bRight = c0
      .clone()
      .add(dir.clone().multiplyScalar(0.96))
      .add(tangent1.clone().multiplyScalar(-0.28));
    const mLeft = nLeft.clone().add(tangent1.clone().multiplyScalar(0.56));
    const mRight = nRight.clone().add(tangent1.clone().multiplyScalar(-0.56));
    const l = c0.clone().add(dir.clone().multiplyScalar(1.4));

    return {
      cCarbene: [c0.x, c0.y, c0.z] as Vec3,
      n1: [nLeft.x, nLeft.y, nLeft.z] as Vec3,
      n2: [nRight.x, nRight.y, nRight.z] as Vec3,
      cBack1: [bLeft.x, bLeft.y, bLeft.z] as Vec3,
      cBack2: [bRight.x, bRight.y, bRight.z] as Vec3,
      mes1: [mLeft.x, mLeft.y, mLeft.z] as Vec3,
      mes2: [mRight.x, mRight.y, mRight.z] as Vec3,
      lblPos: [l.x, l.y, l.z] as Vec3,
    };
  }, [metalPos, offset]);

  return (
    <group>
      <BondCylinder from={metalPos} to={cCarbene} radius={0.06} color="#95b0a7" />
      <BondCylinder from={cCarbene} to={n1} radius={0.044} color="#76938a" />
      <BondCylinder from={cCarbene} to={n2} radius={0.044} color="#76938a" />
      <BondCylinder from={n1} to={cBack1} radius={0.044} color="#76938a" />
      <BondCylinder from={n2} to={cBack2} radius={0.044} color="#76938a" />
      <BondCylinder from={cBack1} to={cBack2} radius={0.044} color="#76938a" />
      <BondCylinder from={n1} to={mes1} radius={0.036} color="#637a72" />
      <BondCylinder from={n2} to={mes2} radius={0.036} color="#637a72" />
      <AtomSphere pos={cCarbene} radius={0.19} color="#3b4945" scaleFactor={cpkScale} />
      <AtomSphere pos={n1} radius={0.19} color="#3b82f6" scaleFactor={cpkScale} />
      <AtomSphere pos={n2} radius={0.19} color="#3b82f6" scaleFactor={cpkScale} />
      <AtomSphere pos={cBack1} radius={0.16} color="#465852" scaleFactor={cpkScale} />
      <AtomSphere pos={cBack2} radius={0.16} color="#465852" scaleFactor={cpkScale} />
      <AtomSphere pos={mes1} radius={0.22} color="#607870" scaleFactor={cpkScale} />
      <AtomSphere pos={mes2} radius={0.22} color="#607870" scaleFactor={cpkScale} />
      <LabelPin pos={lblPos} text={label} visible={showLabels} />
    </group>
  );
}

function CarbeneOrImidoLigand({
  metalPos,
  offset,
  kind,
  label,
  showLabels,
  cpkScale,
}: {
  metalPos: Vec3;
  offset: Vec3;
  kind: "alkylidene" | "fischer-carbene" | "imido" | "alkoxide";
  label: string;
  showLabels: boolean;
  cpkScale: number;
}) {
  const { anchor, subA, subB, lblPos } = useMemo(() => {
    const m = new THREE.Vector3(...metalPos);
    const v = new THREE.Vector3(...offset);
    const dir = v.clone().normalize();
    const { tangent1 } = computeBasis(dir);
    const a = m.clone().add(v);
    const sA = a
      .clone()
      .add(dir.clone().multiplyScalar(0.55))
      .add(tangent1.clone().multiplyScalar(0.5));
    const sB = a
      .clone()
      .add(dir.clone().multiplyScalar(0.45))
      .add(tangent1.clone().multiplyScalar(-0.46));
    const l = a.clone().add(dir.clone().multiplyScalar(1.02));
    return {
      anchor: [a.x, a.y, a.z] as Vec3,
      subA: [sA.x, sA.y, sA.z] as Vec3,
      subB: [sB.x, sB.y, sB.z] as Vec3,
      lblPos: [l.x, l.y, l.z] as Vec3,
    };
  }, [metalPos, offset]);

  if (kind === "imido") {
    return (
      <group>
        <BondCylinder from={metalPos} to={anchor} radius={0.048} color="#93c5fd" order={3} />
        <AtomSphere pos={anchor} radius={0.21} color="#3b82f6" scaleFactor={cpkScale} />
        <BondCylinder from={anchor} to={subA} radius={0.04} color="#769087" />
        <AtomSphere pos={subA} radius={0.24} color="#536b63" scaleFactor={cpkScale} />
        <LabelPin pos={lblPos} text={label} visible={showLabels} />
      </group>
    );
  }

  if (kind === "alkoxide") {
    return (
      <group>
        <BondCylinder from={metalPos} to={anchor} radius={0.052} color="#90a8a0" />
        <AtomSphere pos={anchor} radius={0.21} color="#e2584c" scaleFactor={cpkScale} />
        <BondCylinder from={anchor} to={subA} radius={0.04} color="#769087" />
        <AtomSphere pos={subA} radius={0.22} color="#4d625a" scaleFactor={cpkScale} />
        <LabelPin pos={lblPos} text={label} visible={showLabels} />
      </group>
    );
  }

  // alkylidene (=CHR) or fischer-carbene (=C(OMe)Me)
  return (
    <group>
      <BondCylinder from={metalPos} to={anchor} radius={0.05} color="#d8fa7c" order={2} />
      <AtomSphere pos={anchor} radius={0.2} color="#3b4945" scaleFactor={cpkScale} />
      <BondCylinder from={anchor} to={subA} radius={0.042} color="#7d968e" />
      <BondCylinder from={anchor} to={subB} radius={0.036} color="#8ba39b" />
      <AtomSphere
        pos={subA}
        radius={0.22}
        color={kind === "fischer-carbene" ? "#e2584c" : "#566e66"}
        scaleFactor={cpkScale}
      />
      <AtomSphere
        pos={subB}
        radius={kind === "fischer-carbene" ? 0.18 : 0.12}
        color={kind === "fischer-carbene" ? "#465953" : "#edf5f2"}
        scaleFactor={cpkScale}
      />
      <LabelPin pos={lblPos} text={label} visible={showLabels} />
    </group>
  );
}

function ComplexAssembly({
  complex,
  autoRotate,
  showLabels,
  showOrbitals,
  cpkMode,
  berryActive,
  co2Unbridged,
  eclipsedCp,
}: {
  complex: ComplexDef;
  autoRotate: boolean;
  showLabels: boolean;
  showOrbitals: boolean;
  cpkMode: boolean;
  berryActive: boolean;
  co2Unbridged: boolean;
  eclipsedCp: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [berryPhase, setBerryPhase] = useState(0);
  const cpkScale = cpkMode ? 1.48 : 1;

  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.34;
    }
    if (complex.feature === "berry" && berryActive) {
      setBerryPhase((prev) => (prev + delta * 1.15) % (Math.PI * 2));
    }
  });

  // Compute animated Fe(CO)5 positions during Berry pseudorotation (D3h <-> C4v <-> D3h')
  const effectiveLigands = useMemo(() => {
    if (complex.id === "co2co8" && co2Unbridged) {
      return CO2_UNBRIDGED_LIGANDS;
    }
    if (complex.id === "ferrocene") {
      return complex.ligands3D.map((lig, i) =>
        i === 1 ? { ...lig, twist: eclipsedCp ? 0 : Math.PI / 5 } : lig,
      );
    }
    if (complex.id === "feco5" && berryActive) {
      // Smooth wave 0 -> 1 -> 0 taking axial pair (0,1) toward equatorial and eq pair (3,4) toward axial
      const s = 0.5 - 0.5 * Math.cos(berryPhase); // 0..1
      const r = 1.56;
      const axAngle = Math.PI / 2 - s * (Math.PI / 6); // 90 deg -> 60 deg
      const eqAngle = Math.PI / 3 + s * (Math.PI / 6); // 60 deg -> 90 deg
      const tiltX = -s * 0.36;
      return [
        {
          ...complex.ligands3D[0],
          label: s > 0.45 ? "CO (ax→eq)" : "CO (ax)",
          pos: [tiltX, r * Math.sin(axAngle), r * Math.cos(axAngle) * 0.15] as Vec3,
        },
        {
          ...complex.ligands3D[1],
          label: s > 0.45 ? "CO (ax→eq)" : "CO (ax)",
          pos: [tiltX, -r * Math.sin(axAngle), -r * Math.cos(axAngle) * 0.15] as Vec3,
        },
        {
          ...complex.ligands3D[2],
          label: "CO (pivot)",
          pos: [r, 0, 0] as Vec3,
        },
        {
          ...complex.ligands3D[3],
          label: s > 0.45 ? "CO (eq→ax)" : "CO (eq)",
          pos: [-r * Math.cos(eqAngle), 0, r * Math.sin(eqAngle)] as Vec3,
        },
        {
          ...complex.ligands3D[4],
          label: s > 0.45 ? "CO (eq→ax)" : "CO (eq)",
          pos: [-r * Math.cos(eqAngle), 0, -r * Math.sin(eqAngle)] as Vec3,
        },
      ];
    }
    return complex.ligands3D;
  }, [complex, berryActive, berryPhase, co2Unbridged, eclipsedCp]);

  const effectiveMetals = useMemo(() => {
    if (complex.id === "co2co8" && co2Unbridged) {
      return [
        { symbol: "Co", pos: [-1.18, 0, 0] as Vec3 },
        { symbol: "Co", pos: [1.18, 0, 0] as Vec3 },
      ];
    }
    return complex.metals;
  }, [complex, co2Unbridged]);

  return (
    <group ref={groupRef}>
      {/* Metal-metal bond for dinuclear complexes */}
      {complex.metalMetalBond && (
        <BondCylinder
          from={effectiveMetals[complex.metalMetalBond[0]].pos}
          to={effectiveMetals[complex.metalMetalBond[1]].pos}
          radius={0.1}
          color="#d8fa7c"
          opacity={0.85}
        />
      )}

      {/* Metal centers */}
      {effectiveMetals.map((m, idx) => (
        <group key={`metal-${idx}`}>
          <mesh position={m.pos}>
            <sphereGeometry args={[0.52 * (cpkMode ? 1.2 : 1), 40, 40]} />
            <meshStandardMaterial
              color={m.color ?? complex.metalColor}
              metalness={0.78}
              roughness={0.18}
            />
          </mesh>
          <LabelPin
            pos={[m.pos[0], m.pos[1] - 0.04, m.pos[2] + 0.58]}
            text={m.symbol}
            accent
            visible={showLabels}
          />
        </group>
      ))}

      {/* Ligands */}
      {effectiveLigands.map((lig, i) => {
        const parentMetal = effectiveMetals[lig.metalIndex ?? 0];
        const mPos = parentMetal.pos;

        switch (lig.kind) {
          case "cp":
            return (
              <AromaticRingLigand
                key={i}
                metalPos={mPos}
                centerOffset={lig.pos}
                normal={lig.normal ?? [0, 1, 0]}
                sides={5}
                twist={lig.twist ?? 0}
                label={lig.label}
                showLabels={showLabels}
                showOrbitals={showOrbitals}
                cpkScale={cpkScale}
              />
            );
          case "benzene":
            return (
              <AromaticRingLigand
                key={i}
                metalPos={mPos}
                centerOffset={lig.pos}
                normal={lig.normal ?? [0, 1, 0]}
                sides={6}
                twist={lig.twist ?? 0}
                label={lig.label}
                showLabels={showLabels}
                showOrbitals={showOrbitals}
                cpkScale={cpkScale}
              />
            );
          case "co":
            return (
              <CarbonylLigand
                key={i}
                metalPos={mPos}
                offset={lig.pos}
                label={lig.label}
                showLabels={showLabels}
                showOrbitals={showOrbitals}
                cpkScale={cpkScale}
              />
            );
          case "mu-co": {
            const mB = effectiveMetals[lig.bridgeMetalIndex ?? 1].pos;
            return (
              <BridgingCarbonylLigand
                key={i}
                metalA={mPos}
                metalB={mB}
                bridgePos={lig.pos}
                label={lig.label}
                showLabels={showLabels}
                cpkScale={cpkScale}
              />
            );
          }
          case "alkene":
            return (
              <AlkeneLigand
                key={i}
                metalPos={mPos}
                offset={lig.pos}
                label={lig.label}
                showLabels={showLabels}
                showOrbitals={showOrbitals}
                cpkScale={cpkScale}
              />
            );
          case "phosphine":
            return (
              <PhosphineLigand
                key={i}
                metalPos={mPos}
                offset={lig.pos}
                label={lig.label}
                showLabels={showLabels}
                showOrbitals={showOrbitals}
                cpkScale={cpkScale}
              />
            );
          case "nhc":
            return (
              <NHCLigand
                key={i}
                metalPos={mPos}
                offset={lig.pos}
                label={lig.label}
                showLabels={showLabels}
                cpkScale={cpkScale}
              />
            );
          case "alkylidene":
          case "fischer-carbene":
          case "imido":
          case "alkoxide":
            return (
              <CarbeneOrImidoLigand
                key={i}
                metalPos={mPos}
                offset={lig.pos}
                kind={lig.kind}
                label={lig.label}
                showLabels={showLabels}
                cpkScale={cpkScale}
              />
            );
          case "halide":
          default: {
            const absPos: Vec3 = [
              mPos[0] + lig.pos[0],
              mPos[1] + lig.pos[1],
              mPos[2] + lig.pos[2],
            ];
            const dir = new THREE.Vector3(...lig.pos).normalize();
            const lblPos: Vec3 = [
              absPos[0] + dir.x * 0.48,
              absPos[1] + dir.y * 0.48,
              absPos[2] + dir.z * 0.48,
            ];
            return (
              <group key={i}>
                <BondCylinder from={mPos} to={absPos} radius={0.056} color="#7f9991" />
                <AtomSphere
                  pos={absPos}
                  radius={0.28}
                  color={lig.color ?? "#4ade80"}
                  metalness={0.2}
                  roughness={0.28}
                  scaleFactor={cpkScale}
                />
                <LabelPin pos={lblPos} text={lig.label} visible={showLabels} />
              </group>
            );
          }
        }
      })}
    </group>
  );
}

function CameraRig({
  complexId,
  zoomCommand,
  resetSignal,
  frameDist,
}: {
  complexId: string;
  zoomCommand: { seq: number; factor: number };
  resetSignal: number;
  frameDist: number;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();

  const defaultDist = frameDist;

  // Frame cleanly whenever complex changes or user hits Reset
  useEffect(() => {
    camera.position.set(defaultDist * 0.58, defaultDist * 0.36, defaultDist * 0.74);
    camera.lookAt(0, 0, 0);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  }, [complexId, resetSignal, defaultDist, camera]);

  // Explicit zoom +/- button support
  useEffect(() => {
    if (zoomCommand.seq === 0) return;
    const currentDist = camera.position.length();
    const nextDist = THREE.MathUtils.clamp(
      currentDist * zoomCommand.factor,
      4.0,
      14.0,
    );
    camera.position.setLength(nextDist);
    if (controlsRef.current) {
      controlsRef.current.update();
    }
  }, [zoomCommand, camera]);

  return (
    <OrbitControls
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      enableDamping={true}
      dampingFactor={0.08}
      minDistance={4.0}
      maxDistance={14.0}
    />
  );
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

export function MoleculeViewer3D({
  complex,
  lang,
}: {
  complex: ComplexDef;
  lang: Lang;
}) {
  const [autoRotate, setAutoRotate] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [showOrbitals, setShowOrbitals] = useState(true);
  const [cpkMode, setCpkMode] = useState(false);
  const [berryActive, setBerryActive] = useState(false);
  const [co2Unbridged, setCo2Unbridged] = useState(false);
  const [eclipsedCp, setEclipsedCp] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [zoomCommand, setZoomCommand] = useState({ seq: 0, factor: 1 });

  // Auto-frame: fit the farthest ligand anchor (+ substituent reach) so labels such as
  // "=CHPh" or "CO (ax)" are never clipped at the canvas edge.
  const frameDist = useMemo(() => {
    let r = 0;
    for (const lig of complex.ligands3D) {
      const m = complex.metals[lig.metalIndex ?? 0]?.pos ?? [0, 0, 0];
      const d = Math.hypot(m[0] + lig.pos[0], m[1] + lig.pos[1], m[2] + lig.pos[2]);
      r = Math.max(r, d);
    }
    const reach = r + 1.9; // C≡O / substituents + label pins extend ~1.9 beyond the anchor
    return THREE.MathUtils.clamp(reach * 2.9, 8.6, 13.5);
  }, [complex]);

  return (
    <div className="viewer">
      <div className="viewer-top">
        <div className="viewer-badge">
          <span className="live-dot" />
          <span className="live-tag">3D LIVE</span>
          <PointGroup className="pg-tag" value={complex.pointGroup} />
          <span className="geom-tag">{primaryText(lang, complex.geometry)}</span>
        </div>

        <div className="viewer-tools">
          <button
            type="button"
            className={autoRotate ? "tool-btn active" : "tool-btn"}
            onClick={() => setAutoRotate((v) => !v)}
            title={primaryText(lang, { en: "Toggle auto-rotation", zh: "开关自动旋转" })}
          >
            {autoRotate ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <button
            type="button"
            className={showLabels ? "tool-btn active" : "tool-btn"}
            onClick={() => setShowLabels((v) => !v)}
            title={primaryText(lang, { en: "Toggle 3D labels", zh: "开关 3D 标签" })}
          >
            {showLabels ? <Eye size={13} /> : <EyeOff size={13} />}
          </button>
          <button
            type="button"
            className={showOrbitals ? "tool-btn active" : "tool-btn"}
            onClick={() => setShowOrbitals((v) => !v)}
            title={primaryText(lang, {
              en: "Toggle π-clouds & steric cones",
              zh: "开关 π 电子云 / 锥角包络",
            })}
          >
            <Sparkles size={13} />
          </button>
          <button
            type="button"
            className={cpkMode ? "tool-btn active" : "tool-btn"}
            onClick={() => setCpkMode((v) => !v)}
            title={primaryText(lang, {
              en: "Ball-and-stick / Space-filling",
              zh: "球棍模型 / 空间填充",
            })}
          >
            <Maximize2 size={13} />
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={() => setZoomCommand((z) => ({ seq: z.seq + 1, factor: 0.84 }))}
            aria-label="Zoom in"
            title={primaryText(lang, { en: "Zoom in", zh: "放大" })}
          >
            <ZoomIn size={13} />
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={() => setZoomCommand((z) => ({ seq: z.seq + 1, factor: 1.18 }))}
            aria-label="Zoom out"
            title={primaryText(lang, { en: "Zoom out", zh: "缩小" })}
          >
            <ZoomOut size={13} />
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={() => setResetSignal((s) => s + 1)}
            aria-label="Reset camera"
            title={primaryText(lang, { en: "Reset view", zh: "重置视角" })}
          >
            <RefreshCw size={13} />
          </button>
        </div>
      </div>

      {/* Special per-complex interactive controls (Berry pseudorotation, Co2 isomer, Cp conformation) */}
      {complex.feature === "berry" && (
        <div className="viewer-feature-bar">
          <button
            type="button"
            className={berryActive ? "feature-pill active" : "feature-pill"}
            onClick={() => setBerryActive((v) => !v)}
          >
            <Orbit size={13} />
            {berryActive
              ? primaryText(lang, {
                  en: "Berry pseudorotation: Running (D₃h ⇄ C₄v)",
                  zh: "Berry 赝旋转：运行中 (D₃h ⇄ C₄v)",
                })
              : primaryText(lang, {
                  en: "Run Berry pseudorotation",
                  zh: "演示 Berry 赝旋转流变",
                })}
          </button>
        </div>
      )}

      {complex.feature === "co2-isomer" && (
        <div className="viewer-feature-bar">
          <button
            type="button"
            className={!co2Unbridged ? "feature-pill active" : "feature-pill"}
            onClick={() => setCo2Unbridged(false)}
          >
            {primaryText(lang, { en: "Bridged C₂v (2 μ-CO)", zh: "桥联态 C₂v（2 μ-CO）" })}
          </button>
          <button
            type="button"
            className={co2Unbridged ? "feature-pill active" : "feature-pill"}
            onClick={() => setCo2Unbridged(true)}
          >
            {primaryText(lang, { en: "Unbridged D₃d (all terminal)", zh: "非桥联态 D₃d（全端基）" })}
          </button>
        </div>
      )}

      {complex.feature === "staggered-eclipsed" && (
        <div className="viewer-feature-bar">
          <button
            type="button"
            className={!eclipsedCp ? "feature-pill active" : "feature-pill"}
            onClick={() => setEclipsedCp(false)}
          >
            {primaryText(lang, { en: "Staggered D₅d", zh: "交错构象 D₅d" })}
          </button>
          <button
            type="button"
            className={eclipsedCp ? "feature-pill active" : "feature-pill"}
            onClick={() => setEclipsedCp(true)}
          >
            {primaryText(lang, { en: "Eclipsed D₅h", zh: "重叠构象 D₅h" })}
          </button>
        </div>
      )}

      <CanvasErrorBoundary
        fallback={
          <div className="viewer-fallback">
            <strong>{complex.formula}</strong>
            <p>
              {primaryText(lang, {
                en: "WebGL 3D view unavailable in this browser context.",
                zh: "当前浏览器环境无法启用 WebGL 3D 视图。",
              })}
            </p>
          </div>
        }
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [4.2, 2.8, 5.2], fov: 35 }}
          gl={{ antialias: true, powerPreference: "high-performance" }}
        >
          <color attach="background" args={["#0e201b"]} />
          <ambientLight intensity={0.75} />
          <hemisphereLight args={["#e8f8f1", "#132922", 0.9]} />
          <directionalLight position={[5, 6, 5]} intensity={2.4} color="#fffcf5" />
          <directionalLight position={[-5, -3, -4]} intensity={1.1} color="#9fe0d0" />

          {/* 100% local procedural studio environment — zero external HDRI network calls! */}
          <Environment resolution={128} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              position={[0, 6, 3]}
              scale={[10, 6, 1]}
              color="#f8fffc"
            />
            <Lightformer
              form="ring"
              intensity={1.6}
              position={[-6, 2, 2]}
              scale={[5, 5, 1]}
              color="#c8f2e2"
            />
            <Lightformer
              form="circle"
              intensity={1.8}
              position={[6, -1, -3]}
              scale={[4, 4, 1]}
              color="#d8fa7c"
            />
          </Environment>

          <ComplexAssembly
            complex={complex}
            autoRotate={autoRotate}
            showLabels={showLabels}
            showOrbitals={showOrbitals}
            cpkMode={cpkMode}
            berryActive={berryActive}
            co2Unbridged={co2Unbridged}
            eclipsedCp={eclipsedCp}
          />

          <CameraRig
            complexId={complex.id}
            zoomCommand={zoomCommand}
            resetSignal={resetSignal}
            frameDist={frameDist}
          />
        </Canvas>
      </CanvasErrorBoundary>

      <div className="viewer-bottom">
        <span>
          {primaryText(lang, {
            en: "Drag to orbit · Scroll or +/− to zoom",
            zh: "拖拽旋转 · 滚轮或 +/− 缩放",
          })}
        </span>
        <span className="viewer-formula-chip">{complex.formula}</span>
      </div>
    </div>
  );
}
