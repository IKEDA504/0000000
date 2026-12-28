import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  AbsoluteFill,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";

// An original block-style landscape: every texture is a 16x16 grid drawn below.

export type Theme = "day" | "sunset" | "snow" | "autumn" | "cherry";

type Look = {
  sky: string;
  fog: string;
  cloud: string;
  ambient: number;
  sun: number;
  sunColor: string;
  grass: string[];
  leaf: string[];
};

const LOOKS: Record<Theme, Look> = {
  day: {
    sky: "#7db4ff",
    fog: "#a9cdfb",
    cloud: "#ffffff",
    ambient: 1.5,
    sun: 2.2,
    sunColor: "#ffffff",
    grass: ["#5fa83a", "#6ab744", "#75c44d", "#579c35"],
    leaf: ["#3f8a2e", "#357a27", "#4a9a37", "#2c6a20"],
  },
  sunset: {
    sky: "#ff9a5c",
    fog: "#ffc188",
    cloud: "#ffe0c2",
    ambient: 1.25,
    sun: 2,
    sunColor: "#ffb46b",
    grass: ["#5fa83a", "#6ab744", "#75c44d", "#579c35"],
    leaf: ["#3f8a2e", "#357a27", "#4a9a37", "#2c6a20"],
  },
  snow: {
    sky: "#9cc8ee",
    fog: "#d3e6f5",
    cloud: "#ffffff",
    ambient: 1.5,
    sun: 1.9,
    sunColor: "#ffffff",
    grass: ["#e8f1f7", "#f4f9fc", "#dce8f1", "#ffffff"],
    leaf: ["#2f6a4a", "#dfeaf1", "#3a7a56", "#f2f8fb"],
  },
  autumn: {
    sky: "#86bdf5",
    fog: "#c9dcef",
    cloud: "#ffffff",
    ambient: 1.5,
    sun: 2.2,
    sunColor: "#fff1d6",
    grass: ["#a3a03c", "#b3ae47", "#8f9434", "#c0b552"],
    leaf: ["#d9702a", "#c4551f", "#e8923a", "#b8431c"],
  },
  cherry: {
    sky: "#8cc4ff",
    fog: "#cfe0fb",
    cloud: "#ffffff",
    ambient: 1.6,
    sun: 2.1,
    sunColor: "#ffffff",
    grass: ["#6cb548", "#78c252", "#84cf5c", "#62a840"],
    leaf: ["#f5a9c8", "#ee93b8", "#fbc3d9", "#e67fa9"],
  },
};
const HALF_WIDTH = 26;
const LENGTH = 110;
const SPEED = 1.7; // blocks per second

type Paint = (px: number, py: number, r: number) => string;

const shade = (palette: string[], r: number) =>
  palette[Math.floor(r * palette.length)];

const makeTexture = (seed: string, paint: Paint) => {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d")!;
  for (let py = 0; py < 16; py++) {
    for (let px = 0; px < 16; px++) {
      ctx.fillStyle = paint(px, py, random(`${seed}-${px}-${py}`));
      ctx.fillRect(px, py, 1, 1);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

const DIRT = ["#86603f", "#7a5537", "#946b47", "#6d4b30"];
const PATH = ["#c7a767", "#bb9a5b", "#d1b375", "#b08f52"];
const BARK = ["#6b4c2c", "#5c4025", "#775633"];
const STONE = ["#8d8d8d", "#7f7f7f", "#999999", "#747474"];

type Kind = "grass" | "path" | "dirt" | "log" | "leaf" | "stone";

const makeMaterials = (
  look: Look,
): Record<Kind, THREE.Material | THREE.Material[]> => {
  const lambert = (seed: string, paint: Paint) =>
    new THREE.MeshLambertMaterial({ map: makeTexture(seed, paint) });
  const dirt = lambert("dirt", (_x, _y, r) => shade(DIRT, r));
  const grassTop = lambert("grass", (_x, _y, r) => shade(look.grass, r));
  const grassSide = lambert("side", (px, py, r) =>
    py < 3 + Math.floor(random(`edge-${px}`) * 3)
      ? shade(look.grass, r)
      : shade(DIRT, r),
  );
  const ring = lambert("ring", (px, py, r) =>
    Math.floor(Math.max(Math.abs(px - 7.5), Math.abs(py - 7.5))) % 2
      ? shade(["#b08a55", "#a57f4c"], r)
      : shade(["#8d6a3d", "#977344"], r),
  );
  const bark = lambert("bark", (px, _y, r) =>
    px % 4 === 0 ? "#4b331c" : shade(BARK, r),
  );
  return {
    dirt,
    // Box faces: +x, -x, +y, -y, +z, -z
    grass: [grassSide, grassSide, grassTop, dirt, grassSide, grassSide],
    path: lambert("path", (_x, _y, r) => shade(PATH, r)),
    log: [bark, bark, ring, ring, bark, bark],
    leaf: lambert("leaf", (_x, _y, r) => shade(look.leaf, r)),
    stone: lambert("stone", (_x, _y, r) => shade(STONE, r)),
  };
};

const heightAt = (x: number, z: number) => {
  const away = Math.max(0, Math.abs(x) - 5);
  const bumps =
    Math.sin(x * 0.35 + z * 0.13) * 1.3 + Math.sin(z * 0.27 - x * 0.11) * 1.4;
  return Math.max(0, Math.round(away * 0.3 + bumps * Math.min(1, away / 5)));
};

type Blocks = Record<Kind, [number, number, number][]>;

const buildWorld = (): Blocks => {
  const blocks: Blocks = {
    grass: [],
    path: [],
    dirt: [],
    log: [],
    leaf: [],
    stone: [],
  };
  for (let i = -6; i < LENGTH; i++) {
    const z = -i;
    const bend = Math.round(Math.sin(i * 0.12) * 1.5);
    for (let x = -HALF_WIDTH; x <= HALF_WIDTH; x++) {
      const h = heightAt(x, z);
      const onPath = Math.abs(x - bend) <= 1;
      const rocky = h >= 7;
      blocks[onPath ? "path" : rocky ? "stone" : "grass"].push([x, h, z]);
      // Only fill below the surface where a neighbour is lower.
      const lowest = Math.min(
        heightAt(x + 1, z),
        heightAt(x - 1, z),
        heightAt(x, z + 1),
      );
      for (let y = h - 1; y > lowest; y--) {
        blocks[rocky ? "stone" : "dirt"].push([x, y, z]);
      }

      const spaced = (x + 100) % 5 === 0 && i % 6 === 0;
      if (spaced && Math.abs(x) >= 5 && random(`tree-${x}-${i}`) < 0.62) {
        const trunk = 4 + Math.floor(random(`trunk-${x}-${i}`) * 2);
        for (let t = 1; t <= trunk; t++) blocks.log.push([x, h + t, z]);
        for (let ly = 0; ly < 4; ly++) {
          const radius = ly < 2 ? 2 : 1;
          for (let lx = -radius; lx <= radius; lx++) {
            for (let lz = -radius; lz <= radius; lz++) {
              const corner = Math.abs(lx) === radius && Math.abs(lz) === radius;
              const inTrunk = lx === 0 && lz === 0 && ly < 2;
              if (inTrunk || (corner && (ly === 3 || ly === 1))) continue;
              blocks.leaf.push([x + lx, h + trunk - 1 + ly, z + lz]);
            }
          }
        }
      }
    }
  }
  return blocks;
};

const Instances: React.FC<{
  positions: [number, number, number][];
  geometry: THREE.BufferGeometry;
  material: THREE.Material | THREE.Material[];
}> = ({ positions, geometry, material }) => {
  const ref = useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(() => {
    const matrix = new THREE.Matrix4();
    positions.forEach(([x, y, z], i) => {
      ref.current!.setMatrixAt(i, matrix.makeTranslation(x, y, z));
    });
    ref.current!.instanceMatrix.needsUpdate = true;
  }, [positions]);
  return (
    <instancedMesh
      ref={ref}
      args={[geometry, material, positions.length]}
      frustumCulled={false}
    />
  );
};

const Camera: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const camera = useThree((s) => s.camera);
  const t = frame / fps;
  useLayoutEffect(() => {
    camera.position.set(
      Math.sin(t * 0.3) * 0.8,
      5.2 + Math.sin(t * 1.1) * 0.08,
      4 - t * SPEED,
    );
    camera.lookAt(Math.sin(t * 0.3 + 0.5) * 1.2, 4.6, -16 - t * SPEED);
    camera.updateMatrixWorld();
  }, [camera, t]);
  return null;
};

const Clouds: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clouds = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        x: (random(`cx${i}`) - 0.5) * 90,
        y: 19 + Math.floor(random(`cy${i}`) * 9),
        z: -18 - random(`cz${i}`) * 95,
        w: 5 + Math.floor(random(`cw${i}`) * 8),
        d: 3 + Math.floor(random(`cd${i}`) * 5),
      })),
    [],
  );
  return (
    <group position={[(frame / fps) * 0.7, 0, 0]}>
      {clouds.map((c, i) => (
        <mesh key={i} position={[c.x, c.y, c.z]}>
          <boxGeometry args={[c.w, 1, c.d]} />
          <meshBasicMaterial color={color} fog={false} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

const World: React.FC<{ look: Look }> = ({ look }) => {
  const blocks = useMemo(buildWorld, []);
  const materials = useMemo(() => makeMaterials(look), [look]);
  const cube = useMemo(() => new THREE.BoxGeometry(1, 1, 1), []);
  return (
    <>
      {(Object.keys(blocks) as Kind[])
        .filter((k) => blocks[k].length > 0)
        .map((k) => (
          <Instances
            key={k}
            positions={blocks[k]}
            geometry={cube}
            material={materials[k]}
          />
        ))}
    </>
  );
};

export const BlockWorld: React.FC<{ theme?: Theme }> = ({ theme = "day" }) => {
  const look = LOOKS[theme];
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: look.sky }}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: 72, near: 0.1, far: 140 }}
      >
        <color attach="background" args={[look.sky]} />
        <fog attach="fog" args={[look.fog, 26, 72]} />
        <ambientLight intensity={look.ambient} />
        <directionalLight
          position={[8, 20, 10]}
          intensity={look.sun}
          color={look.sunColor}
        />
        <Camera />
        <World look={look} />
        <Clouds color={look.cloud} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
