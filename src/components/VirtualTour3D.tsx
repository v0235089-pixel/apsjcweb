import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ChevronDown,
  ChevronUp,
  Compass,
  FlaskConical,
  MessageCircle,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OFFICIAL_LOGO_URL } from '../data/schoolData';
import { useInViewport } from '../hooks/useInViewport';
import { applyStudioEnvironment, canUseWebGL, isSoftwareGl } from '../utils/webgl';

export type TourZoneId = 'corridor' | 'lab' | 'sports';

interface ViewPreset {
  label: string;
  pos: [number, number, number];
  look: [number, number, number];
}

interface TourZoneConfig {
  id: TourZoneId;
  label: string;
  subtitle: string;
  description: string;
  bg: string;
  fogNear: number;
  fogFar: number;
  presets: ViewPreset[];
}

const TOUR_ZONES: TourZoneConfig[] = [
  {
    id: 'corridor',
    label: 'Academic Corridor',
    subtitle: 'Ventilated Smart-Classroom Wing',
    description:
      'Drag to look down the sunlit corridor lined with daylight classroom windows, wooden doors, and quiet bulletin alcoves.',
    bg: '#E8F1FC',
    fogNear: 12,
    fogFar: 28,
    presets: [
      { label: 'Entrance', pos: [0, 1.55, 6.4], look: [0, 1.35, -4] },
      { label: 'Classroom Bays', pos: [-1.45, 1.5, 2.2], look: [2.2, 1.25, -1.6] },
      { label: 'Display Wall', pos: [1.5, 1.55, -0.8], look: [-2.2, 1.4, -3.5] },
    ],
  },
  {
    id: 'lab',
    label: 'Science Laboratory',
    subtitle: 'Physics · Chemistry · Biology',
    description:
      'Inspect practical student workbenches, tinted optical glassware, safety equipment, and the instructor demonstration station.',
    bg: '#EBF4F8',
    fogNear: 10,
    fogFar: 24,
    presets: [
      { label: 'Lab Overview', pos: [4.8, 2.5, 5.2], look: [0, 0.95, -0.6] },
      { label: 'Experiment Bench', pos: [-1.6, 1.6, 2.4], look: [0.4, 1.0, -0.4] },
      { label: 'Demo Station', pos: [0.4, 1.75, 0.6], look: [0, 1.25, -3.5] },
    ],
  },
  {
    id: 'sports',
    label: 'Sports Grounds',
    subtitle: 'Outdoor Play & Assembly Area',
    description:
      'Explore the open turf pitch, court markings, goalposts, royal-blue spectator steps, and shaded campus perimeter.',
    bg: '#CFE8FF',
    fogNear: 18,
    fogFar: 50,
    presets: [
      { label: 'Aerial View', pos: [9.5, 6.2, 11.5], look: [0, 0.4, 0] },
      { label: 'Field Level', pos: [-6.8, 1.75, 4.8], look: [3.2, 1.0, -0.5] },
      { label: 'Pavilion Steps', pos: [0, 3.0, 9.6], look: [0, 0.6, -2.5] },
    ],
  },
];

const _camGoal = new THREE.Vector3();
const _lookGoal = new THREE.Vector3();
const _lookCurrent = new THREE.Vector3(0, 1.35, -4);
const _offsetVec = new THREE.Vector3();

function AcademicCorridorScene({ software }: { software: boolean }) {
  const [logoTex, setLogoTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let active = true;
    loader.load(OFFICIAL_LOGO_URL, (tex) => {
      if (!active) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      setLogoTex(tex);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      logoTex?.dispose();
    };
  }, [logoTex]);

  const mats = useMemo(() => {
    return {
      floor: new THREE.MeshStandardMaterial({ color: '#E7EBF0', roughness: 0.32, metalness: 0.08 }),
      wall: new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.78 }),
      wainscot: new THREE.MeshStandardMaterial({ color: '#1E3A8A', roughness: 0.48 }),
      accentOrange: new THREE.MeshStandardMaterial({ color: '#F97316', roughness: 0.42 }),
      ceiling: new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: 0.9 }),
      door: new THREE.MeshStandardMaterial({ color: '#9A5B32', roughness: 0.58 }),
      handle: new THREE.MeshStandardMaterial({ color: '#F59E0B', roughness: 0.22, metalness: 0.9 }),
      glass: new THREE.MeshPhysicalMaterial({
        color: '#BAE6FD',
        roughness: 0.06,
        metalness: 0.1,
        clearcoat: 1,
        emissive: '#E0F2FE',
        emissiveIntensity: 0.55,
      }),
      lightBar: new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        emissive: '#FFFBEB',
        emissiveIntensity: 1.4,
      }),
      planter: new THREE.MeshStandardMaterial({ color: '#475569', roughness: 0.6 }),
      foliage: new THREE.MeshStandardMaterial({ color: '#16A34A', roughness: 0.8 }),
      frame: new THREE.MeshStandardMaterial({ color: '#521E4F', roughness: 0.4 }),
      logoBoard: new THREE.MeshStandardMaterial({
        color: '#FFFFFF',
        map: logoTex || undefined,
        roughness: 0.35,
      }),
    };
  }, [logoTex]);

  useEffect(() => {
    return () => Object.values(mats).forEach((m) => m.dispose());
  }, [mats]);

  const bays = [-4.2, -1.4, 1.4, 4.2];

  return (
    <group>
      {/* Floor & Ceiling */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.floor} receiveShadow={!software}>
        <planeGeometry args={[5.8, 16]} />
      </mesh>
      <mesh position={[0, 3.6, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.ceiling}>
        <planeGeometry args={[5.8, 16]} />
      </mesh>

      {/* Center floor guide stripe */}
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.wainscot}>
        <planeGeometry args={[0.14, 15]} />
      </mesh>

      {/* Left Wall — Classroom Doors & Bulletin Boards */}
      <mesh position={[-2.9, 1.8, 0]} material={mats.wall}>
        <boxGeometry args={[0.16, 3.6, 16]} />
      </mesh>
      <mesh position={[-2.8, 0.48, 0]} material={mats.wainscot}>
        <boxGeometry args={[0.04, 0.96, 16]} />
      </mesh>
      <mesh position={[-2.79, 0.98, 0]} material={mats.accentOrange}>
        <boxGeometry args={[0.04, 0.06, 16]} />
      </mesh>

      {bays.map((z) => (
        <group key={`door-${z}`} position={[-2.78, 0, z]}>
          <mesh position={[0, 1.15, 0]} material={mats.door}>
            <boxGeometry args={[0.06, 2.3, 1.05]} />
          </mesh>
          <mesh position={[0.05, 1.08, 0.36]} material={mats.handle}>
            <sphereGeometry args={[0.045, 12, 12]} />
          </mesh>
          <mesh position={[0, 1.65, -0.95]} material={mats.glass}>
            <boxGeometry args={[0.04, 1.05, 0.65]} />
          </mesh>
        </group>
      ))}

      {/* Right Wall — Daylight Windows */}
      <mesh position={[2.9, 1.8, 0]} material={mats.wall}>
        <boxGeometry args={[0.16, 3.6, 16]} />
      </mesh>
      <mesh position={[2.8, 0.5, 0]} material={mats.wainscot}>
        <boxGeometry args={[0.04, 1.0, 16]} />
      </mesh>
      {bays.map((z) => (
        <group key={`win-${z}`} position={[2.79, 2.05, z]}>
          <mesh material={mats.glass}>
            <boxGeometry args={[0.05, 1.65, 2.1]} />
          </mesh>
          <mesh position={[-0.03, 0, 0]} material={mats.wainscot}>
            <boxGeometry args={[0.04, 1.68, 0.07]} />
          </mesh>
        </group>
      ))}

      {/* Overhead LED Light Strips */}
      {[-4.5, -1.5, 1.5, 4.5].map((z) => (
        <mesh key={`light-${z}`} position={[0, 3.55, z]} material={mats.lightBar}>
          <boxGeometry args={[1.6, 0.05, 0.16]} />
        </mesh>
      ))}

      {/* End Feature Wall with Official APSJC Emblem */}
      <mesh position={[0, 1.8, -7.9]} material={mats.wall}>
        <boxGeometry args={[5.8, 3.6, 0.18]} />
      </mesh>
      <mesh position={[0, 0.48, -7.78]} material={mats.wainscot}>
        <boxGeometry args={[5.8, 0.96, 0.04]} />
      </mesh>
      <mesh position={[0, 2.0, -7.75]} rotation={[Math.PI / 2, 0, 0]} material={mats.frame}>
        <cylinderGeometry args={[0.92, 0.92, 0.06, 48]} />
      </mesh>
      <mesh position={[0, 2.0, -7.71]} material={mats.logoBoard}>
        <circleGeometry args={[0.82, 48]} />
      </mesh>

      {/* Indoor Corridor Planters */}
      {[-2.2, 2.2].map((x, i) => (
        <group key={`planter-${i}`} position={[x, 0, -6.5]}>
          <mesh position={[0, 0.25, 0]} material={mats.planter}>
            <cylinderGeometry args={[0.26, 0.2, 0.5, 16]} />
          </mesh>
          <mesh position={[0, 0.72, 0]} material={mats.foliage}>
            <icosahedronGeometry args={[0.34, 1]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function ScienceLabScene({ software }: { software: boolean }) {
  const mats = useMemo(() => {
    return {
      floor: new THREE.MeshStandardMaterial({ color: '#DDE6EE', roughness: 0.42 }),
      wall: new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.75 }),
      accentBlue: new THREE.MeshStandardMaterial({ color: '#0284C7', roughness: 0.4 }),
      benchTop: new THREE.MeshStandardMaterial({ color: '#1E293B', roughness: 0.28, metalness: 0.18 }),
      benchBody: new THREE.MeshStandardMaterial({ color: '#CBD5E1', roughness: 0.55 }),
      stool: new THREE.MeshStandardMaterial({ color: '#F97316', roughness: 0.35 }),
      metal: new THREE.MeshStandardMaterial({ color: '#94A3B8', roughness: 0.2, metalness: 0.9 }),
      board: new THREE.MeshStandardMaterial({ color: '#0F172A', roughness: 0.45 }),
      glassBlue: new THREE.MeshPhysicalMaterial({
        color: '#38BDF8',
        transparent: true,
        opacity: 0.72,
        roughness: 0.08,
        clearcoat: 1,
      }),
      glassAmber: new THREE.MeshPhysicalMaterial({
        color: '#F59E0B',
        transparent: true,
        opacity: 0.76,
        roughness: 0.08,
        clearcoat: 1,
      }),
      glassGreen: new THREE.MeshPhysicalMaterial({
        color: '#10B981',
        transparent: true,
        opacity: 0.76,
        roughness: 0.08,
        clearcoat: 1,
      }),
      cabinet: new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.5 }),
    };
  }, []);

  useEffect(() => {
    return () => Object.values(mats).forEach((m) => m.dispose());
  }, [mats]);

  const benchRows = [
    [-2.1, -0.2],
    [2.1, -0.2],
    [-2.1, 2.5],
    [2.1, 2.5],
  ];

  return (
    <group>
      {/* Floor & Walls */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.floor} receiveShadow={!software}>
        <planeGeometry args={[12, 11]} />
      </mesh>
      <mesh position={[0, 2.2, -5.2]} material={mats.wall}>
        <boxGeometry args={[12, 4.4, 0.2]} />
      </mesh>
      <mesh position={[-5.9, 2.2, 0]} material={mats.wall}>
        <boxGeometry args={[0.2, 4.4, 11]} />
      </mesh>
      <mesh position={[0, 0.25, -5.06]} material={mats.accentBlue}>
        <boxGeometry args={[12, 0.5, 0.04]} />
      </mesh>

      {/* Teacher Smart/Marker Board */}
      <mesh position={[0, 2.15, -5.02]} material={mats.board}>
        <boxGeometry args={[5.2, 1.85, 0.08]} />
      </mesh>
      <mesh position={[0, 1.18, -4.96]} material={mats.metal}>
        <boxGeometry args={[5.3, 0.08, 0.14]} />
      </mesh>

      {/* Instructor Demo Bench */}
      <group position={[0, 0, -3.5]}>
        <mesh position={[0, 0.45, 0]} material={mats.benchBody} castShadow={!software}>
          <boxGeometry args={[3.4, 0.9, 1.1]} />
        </mesh>
        <mesh position={[0, 0.94, 0]} material={mats.benchTop}>
          <boxGeometry args={[3.55, 0.09, 1.24]} />
        </mesh>
        <mesh position={[-0.9, 1.18, 0]} material={mats.glassBlue}>
          <cylinderGeometry args={[0.08, 0.16, 0.36, 16]} />
        </mesh>
        <mesh position={[-0.45, 1.16, 0.12]} material={mats.glassAmber}>
          <cylinderGeometry args={[0.1, 0.1, 0.32, 16]} />
        </mesh>
        <mesh position={[0.7, 1.2, -0.1]} material={mats.glassGreen}>
          <cylinderGeometry args={[0.07, 0.14, 0.4, 16]} />
        </mesh>
      </group>

      {/* Student Lab Workbenches & Stools */}
      {benchRows.map(([x, z], idx) => (
        <group key={`bench-${idx}`} position={[x, 0, z]}>
          <mesh position={[0, 0.44, 0]} material={mats.benchBody} castShadow={!software}>
            <boxGeometry args={[2.8, 0.88, 1.0]} />
          </mesh>
          <mesh position={[0, 0.91, 0]} material={mats.benchTop}>
            <boxGeometry args={[2.95, 0.08, 1.14]} />
          </mesh>
          {/* Brass tap / rack */}
          <mesh position={[0, 1.12, 0]} material={mats.metal}>
            <cylinderGeometry args={[0.03, 0.03, 0.38, 12]} />
          </mesh>
          {/* Glassware */}
          <mesh position={[-0.7, 1.11, 0.15]} material={idx % 2 === 0 ? mats.glassBlue : mats.glassGreen}>
            <cylinderGeometry args={[0.07, 0.12, 0.3, 14]} />
          </mesh>
          <mesh position={[0.68, 1.1, -0.1]} material={mats.glassAmber}>
            <cylinderGeometry args={[0.08, 0.08, 0.28, 14]} />
          </mesh>
          {/* Two colourful orange lab stools */}
          {[-0.78, 0.78].map((sx) => (
            <group key={`stool-${sx}`} position={[sx, 0, 0.92]}>
              <mesh position={[0, 0.31, 0]} material={mats.metal}>
                <cylinderGeometry args={[0.04, 0.06, 0.62, 10]} />
              </mesh>
              <mesh position={[0, 0.64, 0]} material={mats.stool}>
                <cylinderGeometry args={[0.2, 0.18, 0.07, 18]} />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      {/* Side Apparatus Cabinets */}
      {[-3.2, -1.0, 1.2].map((z) => (
        <mesh key={`cab-${z}`} position={[-5.45, 1.0, z]} material={mats.cabinet}>
          <boxGeometry args={[0.68, 2.0, 1.6]} />
        </mesh>
      ))}
    </group>
  );
}

function SportsGroundsScene({ software }: { software: boolean }) {
  const mats = useMemo(() => {
    return {
      ground: new THREE.MeshStandardMaterial({ color: '#4D7C0F', roughness: 0.92 }),
      turf: new THREE.MeshStandardMaterial({ color: '#16A34A', roughness: 0.85 }),
      line: new THREE.MeshBasicMaterial({ color: '#FFFFFF', polygonOffset: true, polygonOffsetFactor: -1 }),
      goal: new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.3, metalness: 0.6 }),
      pavilionBlue: new THREE.MeshStandardMaterial({ color: '#1D4ED8', roughness: 0.45 }),
      pavilionOrange: new THREE.MeshStandardMaterial({ color: '#F97316', roughness: 0.4 }),
      stepConcrete: new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.72 }),
      trunk: new THREE.MeshStandardMaterial({ color: '#78350F', roughness: 0.9 }),
      foliage: new THREE.MeshStandardMaterial({ color: '#15803D', roughness: 0.8 }),
      track: new THREE.MeshStandardMaterial({ color: '#C2410C', roughness: 0.88 }),
    };
  }, []);

  useEffect(() => {
    return () => Object.values(mats).forEach((m) => m.dispose());
  }, [mats]);

  return (
    <group>
      {/* Extended Outdoor Meadow */}
      <mesh position={[0, -0.04, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.ground}>
        <planeGeometry args={[70, 70]} />
      </mesh>
      {/* Terracotta Running Track Border */}
      <mesh position={[0, -0.01, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.track}>
        <planeGeometry args={[21, 14]} />
      </mesh>
      {/* Green Sports Turf */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.turf} receiveShadow={!software}>
        <planeGeometry args={[17.6, 10.6]} />
      </mesh>

      {/* Court Markings */}
      <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.line}>
        <planeGeometry args={[0.12, 10.0]} />
      </mesh>
      <mesh position={[0, 0.035, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.line}>
        <ringGeometry args={[1.55, 1.67, 48]} />
      </mesh>
      <mesh position={[0, 0.035, -5.0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.line}>
        <planeGeometry args={[17.0, 0.12]} />
      </mesh>
      <mesh position={[0, 0.035, 5.0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.line}>
        <planeGeometry args={[17.0, 0.12]} />
      </mesh>

      {/* Two Goalposts */}
      {[-8.3, 8.3].map((x) => (
        <group key={`goal-${x}`} position={[x, 0, 0]}>
          <mesh position={[0, 0.9, -1.6]} material={mats.goal}>
            <cylinderGeometry args={[0.06, 0.06, 1.8, 12]} />
          </mesh>
          <mesh position={[0, 0.9, 1.6]} material={mats.goal}>
            <cylinderGeometry args={[0.06, 0.06, 1.8, 12]} />
          </mesh>
          <mesh position={[0, 1.8, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.goal}>
            <cylinderGeometry args={[0.06, 0.06, 3.28, 12]} />
          </mesh>
        </group>
      ))}

      {/* Spectator Pavilion Steps */}
      <group position={[0, 0, -7.8]}>
        {[0, 1, 2].map((step) => (
          <mesh key={step} position={[0, 0.25 + step * 0.42, -step * 0.72]} material={mats.stepConcrete}>
            <boxGeometry args={[12.5, 0.42, 0.78]} />
          </mesh>
        ))}
        <mesh position={[0, 2.8, -1.6]} material={mats.pavilionBlue}>
          <boxGeometry args={[12.8, 0.18, 2.9]} />
        </mesh>
        <mesh position={[0, 2.92, -0.25]} material={mats.pavilionOrange}>
          <boxGeometry args={[12.8, 0.14, 0.18]} />
        </mesh>
        {[-5.4, 0, 5.4].map((x) => (
          <mesh key={x} position={[x, 1.5, -0.5]} material={mats.pavilionBlue}>
            <cylinderGeometry args={[0.1, 0.12, 2.6, 12]} />
          </mesh>
        ))}
      </group>

      {/* Perimeter Campus Trees */}
      {[
        [-11.5, -6.5],
        [-11.5, 0.5],
        [-11.2, 6.8],
        [11.5, -6.2],
        [11.5, 1.2],
        [11.2, 6.6],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.9, 0]} material={mats.trunk}>
            <cylinderGeometry args={[0.18, 0.26, 1.8, 8]} />
          </mesh>
          <mesh position={[0, 2.4, 0]} material={mats.foliage}>
            <icosahedronGeometry args={[1.35, 1]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function TourCameraRig({
  zone,
  presetIndex,
  dragAnglesRef,
  resetTick,
}: {
  zone: TourZoneConfig;
  presetIndex: number;
  dragAnglesRef: React.MutableRefObject<{ yaw: number; pitch: number; zoom: number }>;
  resetTick: number;
}) {
  const { gl, scene, camera } = useThree();
  const software = useMemo(() => isSoftwareGl(), []);

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.06;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    const disposeEnv = applyStudioEnvironment(gl, scene);
    return () => disposeEnv();
  }, [gl, scene]);

  useEffect(() => {
    scene.background = new THREE.Color(zone.bg);
    scene.fog = new THREE.Fog(zone.bg, zone.fogNear, zone.fogFar);
  }, [scene, zone]);

  useEffect(() => {
    dragAnglesRef.current.yaw = 0;
    dragAnglesRef.current.pitch = 0;
    dragAnglesRef.current.zoom = 1;
  }, [zone.id, presetIndex, resetTick, dragAnglesRef]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const preset = zone.presets[presetIndex] || zone.presets[0];
    const basePos = _camGoal.set(preset.pos[0], preset.pos[1], preset.pos[2]);
    const baseLook = _lookGoal.set(preset.look[0], preset.look[1], preset.look[2]);

    // Orbit offset controlled gently by pointer drag & zoom
    _offsetVec.copy(basePos).sub(baseLook);
    const dist = Math.max(2.2, _offsetVec.length() * dragAnglesRef.current.zoom);
    const baseAzimuth = Math.atan2(_offsetVec.x, _offsetVec.z);
    const basePolar = Math.acos(THREE.MathUtils.clamp(_offsetVec.y / Math.max(0.001, _offsetVec.length()), -0.98, 0.98));

    const az = baseAzimuth + dragAnglesRef.current.yaw;
    const po = THREE.MathUtils.clamp(basePolar + dragAnglesRef.current.pitch, 0.25, 1.5);

    const tx = baseLook.x + dist * Math.sin(po) * Math.sin(az);
    const ty = Math.max(0.6, baseLook.y + dist * Math.cos(po));
    const tz = baseLook.z + dist * Math.sin(po) * Math.cos(az);

    camera.position.x = THREE.MathUtils.damp(camera.position.x, tx, 4.5, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, ty, 4.5, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, tz, 4.5, dt);

    _lookCurrent.x = THREE.MathUtils.damp(_lookCurrent.x, baseLook.x, 4.5, dt);
    _lookCurrent.y = THREE.MathUtils.damp(_lookCurrent.y, baseLook.y, 4.5, dt);
    _lookCurrent.z = THREE.MathUtils.damp(_lookCurrent.z, baseLook.z, 4.5, dt);
    camera.lookAt(_lookCurrent);
  });

  return (
    <>
      <hemisphereLight args={['#FFFFFF', '#BFDBFE', zone.id === 'sports' ? 1.15 : 0.95]} />
      <directionalLight
        position={[7, 11, 8]}
        intensity={zone.id === 'sports' ? 2.1 : 1.55}
        color={zone.id === 'sports' ? '#FFFBEB' : '#FFFFFF'}
        castShadow={!software}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-6, 4, -5]} intensity={0.75} color="#93C5FD" />

      {zone.id === 'corridor' && <AcademicCorridorScene software={software} />}
      {zone.id === 'lab' && <ScienceLabScene software={software} />}
      {zone.id === 'sports' && <SportsGroundsScene software={software} />}
    </>
  );
}

export const VirtualTour3D = memo(function VirtualTour3D() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInViewport(sectionRef, '220px 0px');
  const [hasEntered, setHasEntered] = useState(false);

  const [zoneId, setZoneId] = useState<TourZoneId>('corridor');
  const [presetIndex, setPresetIndex] = useState(0);
  const [dockExpanded, setDockExpanded] = useState(true);
  const [resetTick, setResetTick] = useState(0);
  const [webglOk, setWebglOk] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    if (inView) setHasEntered(true);
  }, [inView]);

  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const dragAnglesRef = useRef({ yaw: 0, pitch: 0, zoom: 1 });

  useEffect(() => {
    setWebglOk(canUseWebGL());
  }, []);

  const currentZone = TOUR_ZONES.find((z) => z.id === zoneId) || TOUR_ZONES[0];
  const software = useMemo(() => (typeof document !== 'undefined' ? isSoftwareGl() : false), []);

  const selectZone = (id: TourZoneId) => {
    setZoneId(id);
    setPresetIndex(0);
  };

  const whatsappTourUrl = `https://wa.me/919922238466?text=${encodeURIComponent(
    `Hello APSJC! I just explored the 3D virtual tour (${currentZone.label}) and would like to schedule an in-person campus visit.`,
  )}`;

  return (
    <section
      ref={sectionRef}
      id="virtual-tour"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F4F8FF] to-[#EEF4FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="section-reveal flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="font-mono-num text-xs font-bold tracking-[0.18em] text-[#1D4ED8] uppercase">
              Interactive 3D Virtual Tour
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2.1rem,4vw,3.3rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Walk Through APSJC from Your Browser.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
              Drag to look around, scroll to zoom, and switch smoothly between the{' '}
              <strong className="font-semibold text-[#1E3A8A]">Academic Corridor</strong>,{' '}
              <strong className="font-semibold text-[#0284C7]">Science Laboratory</strong>, and{' '}
              <strong className="font-semibold text-[#EA580C]">Sports Grounds</strong>.
            </p>
          </div>

          <a
            href={whatsappTourUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-bold"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Book In-Person Tour</span>
          </a>
        </div>

        {/* Dedicated 3D Tour Viewport with Collapsible Bottom Dock */}
        <div className="mt-10 overflow-hidden rounded-[32px] border border-[#1D4ED8]/15 bg-[#0F172A] shadow-[0_28px_70px_-30px_rgba(29,78,216,0.34)]">
          <div
            className="relative h-[440px] w-full cursor-grab select-none active:cursor-grabbing sm:h-[520px] lg:h-[580px]"
            onPointerDown={(e) => {
              draggingRef.current = true;
              lastPointerRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={(e) => {
              if (!draggingRef.current) return;
              const dx = e.clientX - lastPointerRef.current.x;
              const dy = e.clientY - lastPointerRef.current.y;
              lastPointerRef.current = { x: e.clientX, y: e.clientY };
              dragAnglesRef.current.yaw -= dx * 0.0065;
              dragAnglesRef.current.pitch = THREE.MathUtils.clamp(
                dragAnglesRef.current.pitch - dy * 0.0045,
                -0.55,
                0.55,
              );
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onPointerLeave={() => {
              draggingRef.current = false;
            }}
            onWheel={(e) => {
              dragAnglesRef.current.zoom = THREE.MathUtils.clamp(
                dragAnglesRef.current.zoom + e.deltaY * 0.0008,
                0.65,
                1.45,
              );
            }}
          >
            {!webglOk || contextLost ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#0EA5E9] p-8 text-center text-white">
                <Compass className="h-12 w-12 text-[#FDE047]" aria-hidden="true" />
                <p className="mt-4 font-display text-2xl font-bold">{currentZone.label}</p>
                <p className="mt-2 max-w-[420px] text-sm text-white/85">
                  3D preview requires WebGL. You can still schedule an in-person walkthrough of the
                  Narhe campus via WhatsApp.
                </p>
              </div>
            ) : !hasEntered ? (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1E3A8A] to-[#0EA5E9] p-8 text-center text-white">
                <Compass className="h-10 w-10 text-[#FDE047]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-bold">Loading 3D Campus Tour…</p>
              </div>
            ) : (
              <Canvas
                frameloop={inView ? 'always' : 'demand'}
                dpr={software || (typeof window !== 'undefined' && window.innerWidth < 768) ? 1 : [1, 1.5]}
                shadows={!software}
                camera={{ position: [0, 1.55, 6.4], fov: 46, near: 0.1, far: 100 }}
                gl={{ antialias: !software, powerPreference: 'high-performance' }}
                onCreated={({ gl }) => {
                  const canvas = gl.domElement;
                  canvas.addEventListener('webglcontextlost', (ev) => {
                    ev.preventDefault();
                    setContextLost(true);
                  });
                  canvas.addEventListener('webglcontextrestored', () => setContextLost(false));
                }}
              >
                <TourCameraRig
                  zone={currentZone}
                  presetIndex={presetIndex}
                  dragAnglesRef={dragAnglesRef}
                  resetTick={resetTick}
                />
              </Canvas>
            )}

            {/* Minimal Top-Left Zone Info Tag (solid translucent, zero backdrop-blur over WebGL) */}
            <div className="pointer-events-none absolute left-4 top-4 rounded-2xl bg-[#0F172A]/82 px-4 py-2.5 text-white sm:left-6 sm:top-6">
              <p className="font-mono-num text-[10px] font-bold tracking-[0.16em] text-[#FDE047] uppercase">
                {currentZone.subtitle}
              </p>
              <p className="font-display text-base font-bold leading-snug">{currentZone.label}</p>
            </div>

            {/* Unified Collapsible Bottom Control Dock */}
            <div
              className="pointer-events-auto absolute bottom-4 left-1/2 z-20 flex w-[94%] max-w-[820px] -translate-x-1/2 flex-col items-center"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setDockExpanded((v) => !v)}
                className="mb-1.5 inline-flex items-center gap-1.5 rounded-full bg-[#0F172A]/86 px-3.5 py-1 text-[11px] font-semibold text-white/90 hover:text-white"
              >
                {dockExpanded ? (
                  <>
                    <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Hide Controls</span>
                  </>
                ) : (
                  <>
                    <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Show Tour Controls</span>
                  </>
                )}
              </button>

              {dockExpanded && (
                <div className="flex w-full flex-col gap-2.5 rounded-2xl border border-white/15 bg-[#0F172A]/90 p-3 text-white sm:flex-row sm:items-center sm:justify-between sm:px-4">
                  {/* Zone Buttons */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {TOUR_ZONES.map((z) => {
                      const active = z.id === zoneId;
                      return (
                        <button
                          key={z.id}
                          type="button"
                          onClick={() => selectZone(z.id)}
                          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                            active
                              ? 'bg-[#F97316] text-white'
                              : 'bg-white/10 text-white/85 hover:bg-white/20'
                          }`}
                        >
                          {z.id === 'corridor' && <Compass className="h-3.5 w-3.5" aria-hidden="true" />}
                          {z.id === 'lab' && <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />}
                          {z.id === 'sports' && <Trophy className="h-3.5 w-3.5" aria-hidden="true" />}
                          <span>{z.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Camera Viewpoint Presets & Reset */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {currentZone.presets.map((p, idx) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => setPresetIndex(idx)}
                        className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-medium transition-colors ${
                          presetIndex === idx
                            ? 'bg-[#38BDF8] text-[#0F172A] font-bold'
                            : 'border border-white/15 text-white/80 hover:bg-white/10'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => setResetTick((v) => v + 1)}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/15 text-white/85 hover:bg-white/15"
                      title="Reset camera angle"
                      aria-label="Reset camera angle"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0B1120] px-6 py-3.5 text-xs text-slate-300">
            <span>{currentZone.description}</span>
            <span className="text-[11px] text-[#FDE047]">
              Architectural 3D concept representation · Not a live camera feed
            </span>
          </div>
        </div>
      </div>
    </section>
  );
});
