import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { memo, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { OFFICIAL_LOGO_URL } from '../data/schoolData';
import { useInViewport } from '../hooks/useInViewport';
import { applyStudioEnvironment, canUseWebGL, isSoftwareGl } from '../utils/webgl';

export type HeroStageMode = 'logo' | 'campus';

interface LogoMedallion3DProps {
  mode: HeroStageMode;
  reducedMotion: boolean;
  scrollProgressRef: MutableRefObject<number>;
}

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _lookCurrent = new THREE.Vector3(0, 0, 0);

function OfficialLogoMedallion({
  visible,
  software,
  reducedMotion,
  scrollProgressRef,
}: {
  visible: boolean;
  software: boolean;
  reducedMotion: boolean;
  scrollProgressRef: MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const entranceRef = useRef(0);
  const [logoTex, setLogoTex] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let mounted = true;
    loader.load(OFFICIAL_LOGO_URL, (tex) => {
      if (!mounted) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = software ? 1 : 4;
      tex.needsUpdate = true;
      setLogoTex(tex);
    });
    return () => {
      mounted = false;
    };
  }, [software]);

  useEffect(() => {
    return () => {
      logoTex?.dispose();
    };
  }, [logoTex]);

  const mats = useMemo(() => {
    const plumRim = new THREE.MeshPhysicalMaterial({
      color: '#521E4F',
      metalness: 0.72,
      roughness: 0.24,
      clearcoat: 0.7,
      clearcoatRoughness: 0.16,
    });
    const goldRim = new THREE.MeshPhysicalMaterial({
      color: '#F59E0B',
      metalness: 0.88,
      roughness: 0.2,
      clearcoat: 0.6,
    });
    const whiteEdge = new THREE.MeshStandardMaterial({
      color: '#F8FAFC',
      metalness: 0.15,
      roughness: 0.24,
    });
    const glassCap = new THREE.MeshPhysicalMaterial({
      color: '#FFFFFF',
      transparent: true,
      opacity: 0.14,
      roughness: 0.06,
      metalness: 0.04,
      clearcoat: 0.85,
      depthWrite: false,
    });
    const faceMat = new THREE.MeshStandardMaterial({
      color: logoTex ? '#FFFFFF' : '#FBF4E4',
      map: logoTex || undefined,
      roughness: 0.36,
      metalness: 0.04,
    });
    return { plumRim, goldRim, whiteEdge, glassCap, faceMat };
  }, [logoTex]);

  useEffect(() => {
    return () => {
      Object.values(mats).forEach((m) => m.dispose());
    };
  }, [mats]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const g = groupRef.current;
    if (!g) return;

    const targetScale = visible ? 1 : 0.001;
    const nextScale = THREE.MathUtils.damp(g.scale.x, targetScale, 5.2, dt);
    g.scale.setScalar(nextScale);
    g.visible = nextScale > 0.02;
    if (!g.visible) return;

    if (!reducedMotion) {
      entranceRef.current = THREE.MathUtils.damp(entranceRef.current, 1, 2.2, dt);
      const t = state.clock.elapsedTime;
      const introSpin = (1 - entranceRef.current) * Math.PI * 1.15;
      const gentleOsc = Math.sin(t * 0.72) * 0.22;
      g.rotation.y = introSpin + gentleOsc + scrollProgressRef.current * Math.PI * 0.38;
      g.rotation.x = Math.sin(t * 0.5) * 0.08 + (1 - entranceRef.current) * 0.2;
      g.position.y = Math.sin(t * 1.05) * 0.12;
    } else {
      g.rotation.y = 0;
      g.rotation.x = 0;
      g.position.y = 0;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.plumRim}>
        <cylinderGeometry args={[1.64, 1.64, 0.22, 48]} />
      </mesh>
      <mesh material={mats.goldRim}>
        <torusGeometry args={[1.68, 0.052, 16, 64]} />
      </mesh>
      <mesh position={[0, 0, 0.112]} material={mats.whiteEdge}>
        <torusGeometry args={[1.55, 0.022, 12, 64]} />
      </mesh>
      <mesh position={[0, 0, -0.112]} material={mats.whiteEdge}>
        <torusGeometry args={[1.55, 0.022, 12, 64]} />
      </mesh>
      <mesh position={[0, 0, 0.115]} material={mats.faceMat}>
        <circleGeometry args={[1.54, 48]} />
      </mesh>
      <mesh position={[0, 0, -0.115]} rotation={[0, Math.PI, 0]} material={mats.faceMat}>
        <circleGeometry args={[1.54, 48]} />
      </mesh>
      <mesh position={[0, 0, 0.132]} renderOrder={2} material={mats.glassCap}>
        <circleGeometry args={[1.58, 48]} />
      </mesh>
    </group>
  );
}

function ColourfulOrbitObjects({
  reducedMotion,
  scrollProgressRef,
}: {
  reducedMotion: boolean;
  scrollProgressRef: MutableRefObject<number>;
}) {
  const orbitRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const bookRef = useRef<THREE.Group>(null);

  const mats = useMemo(() => {
    // Eliminated expensive transmission extra-pass while preserving glossy sky-blue aesthetic
    return {
      royal: new THREE.MeshStandardMaterial({ color: '#1D4ED8', roughness: 0.2, metalness: 0.42 }),
      sky: new THREE.MeshStandardMaterial({
        color: '#0EA5E9',
        roughness: 0.16,
        metalness: 0.32,
        transparent: true,
        opacity: 0.88,
      }),
      orange: new THREE.MeshStandardMaterial({ color: '#F97316', roughness: 0.22, metalness: 0.32 }),
      yellow: new THREE.MeshStandardMaterial({ color: '#FACC15', roughness: 0.2, metalness: 0.45 }),
      purple: new THREE.MeshStandardMaterial({ color: '#7C3AED', roughness: 0.24, metalness: 0.38 }),
      paper: new THREE.MeshStandardMaterial({ color: '#FFFBEB', roughness: 0.68, metalness: 0.02 }),
    };
  }, []);

  useEffect(() => {
    return () => Object.values(mats).forEach((m) => m.dispose());
  }, [mats]);

  useFrame((state) => {
    if (reducedMotion || !orbitRef.current) return;
    const t = state.clock.elapsedTime;
    orbitRef.current.rotation.y = t * 0.14 + scrollProgressRef.current * 0.8;
    if (ringRef.current) ringRef.current.rotation.z = t * 0.2;
    if (bookRef.current) {
      bookRef.current.position.y = -1.62 + Math.sin(t * 1.35 + 1.2) * 0.1;
      bookRef.current.rotation.y = -0.35 + Math.sin(t * 0.7) * 0.22;
    }
  });

  return (
    <group ref={orbitRef}>
      <mesh ref={ringRef} rotation={[Math.PI / 2.4, 0.32, 0]} material={mats.sky}>
        <torusGeometry args={[2.45, 0.026, 12, 72]} />
      </mesh>
      <mesh rotation={[Math.PI / 3.1, -0.58, 0.2]} material={mats.purple}>
        <torusGeometry args={[2.75, 0.016, 12, 72]} />
      </mesh>

      <mesh position={[-2.25, 1.12, 0.55]} rotation={[0.4, 0.6, 0.2]} material={mats.sky}>
        <octahedronGeometry args={[0.3, 0]} />
      </mesh>
      <mesh position={[2.22, 1.25, -0.35]} material={mats.orange}>
        <torusGeometry args={[0.26, 0.09, 14, 32]} />
      </mesh>
      <mesh position={[2.42, -0.68, 0.5]} material={mats.yellow}>
        <sphereGeometry args={[0.22, 20, 20]} />
      </mesh>
      <mesh position={[-2.32, -0.82, -0.25]} rotation={[0.6, 0.2, 0.4]} material={mats.royal}>
        <icosahedronGeometry args={[0.27, 0]} />
      </mesh>
      <mesh position={[0.45, 2.28, -0.5]} material={mats.purple}>
        <dodecahedronGeometry args={[0.2, 0]} />
      </mesh>

      <group ref={bookRef} position={[-1.45, -1.62, 1.1]} rotation={[0.28, -0.35, 0.06]} scale={0.78}>
        <mesh position={[-0.3, 0, 0]} rotation={[0, 0, 0.24]} material={mats.orange}>
          <boxGeometry args={[0.58, 0.06, 0.42]} />
        </mesh>
        <mesh position={[0.3, 0, 0]} rotation={[0, 0, -0.24]} material={mats.orange}>
          <boxGeometry args={[0.58, 0.06, 0.42]} />
        </mesh>
        <mesh position={[-0.27, 0.045, 0]} rotation={[0, 0, 0.24]} material={mats.paper}>
          <boxGeometry args={[0.5, 0.045, 0.36]} />
        </mesh>
        <mesh position={[0.27, 0.045, 0]} rotation={[0, 0, -0.24]} material={mats.paper}>
          <boxGeometry args={[0.5, 0.045, 0.36]} />
        </mesh>
      </group>
    </group>
  );
}

function ColourfulCampusModel({
  visible,
  reducedMotion,
}: {
  visible: boolean;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const mats = useMemo(() => {
    return {
      plinth: new THREE.MeshStandardMaterial({ color: '#E2E8F0', roughness: 0.72 }),
      walls: new THREE.MeshStandardMaterial({ color: '#F8FAFC', roughness: 0.45 }),
      royal: new THREE.MeshStandardMaterial({ color: '#1D4ED8', roughness: 0.35, metalness: 0.2 }),
      sky: new THREE.MeshStandardMaterial({ color: '#0EA5E9', roughness: 0.22, metalness: 0.25 }),
      orange: new THREE.MeshStandardMaterial({ color: '#F97316', roughness: 0.3, metalness: 0.15 }),
      plum: new THREE.MeshStandardMaterial({ color: '#521E4F', roughness: 0.35, metalness: 0.25 }),
      glass: new THREE.MeshStandardMaterial({ color: '#38BDF8', roughness: 0.12, metalness: 0.45 }),
      foliage: new THREE.MeshStandardMaterial({ color: '#16A34A', roughness: 0.78 }),
      trunk: new THREE.MeshStandardMaterial({ color: '#78350F', roughness: 0.9 }),
    };
  }, []);

  useEffect(() => {
    return () => Object.values(mats).forEach((m) => m.dispose());
  }, [mats]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const g = groupRef.current;
    if (!g) return;
    const targetScale = visible ? 1 : 0.001;
    const s = THREE.MathUtils.damp(g.scale.x, targetScale, 5.2, dt);
    g.scale.setScalar(s);
    g.visible = s > 0.02;
    if (g.visible && !reducedMotion) {
      g.rotation.y = -0.35 + Math.sin(state.clock.elapsedTime * 0.35) * 0.22;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.95, 0]} scale={0.001} visible={false}>
      <mesh position={[0, 0.08, 0]} material={mats.plinth}>
        <boxGeometry args={[4.4, 0.16, 2.9]} />
      </mesh>
      <mesh position={[0, 1.15, -0.08]} material={mats.walls}>
        <boxGeometry args={[3.3, 1.98, 1.5]} />
      </mesh>
      <mesh position={[1.18, 0.95, 0.25]} material={mats.walls}>
        <boxGeometry args={[1.0, 1.58, 0.9]} />
      </mesh>
      <mesh position={[-1.2, 0.92, 0.12]} material={mats.walls}>
        <boxGeometry args={[0.92, 1.52, 1.05]} />
      </mesh>
      {[0.48, 0.98, 1.48, 1.98].map((y, idx) => (
        <group key={y} position={[0, y, 0]}>
          <mesh position={[0, 0.18, -0.05]} material={idx === 3 ? mats.plum : mats.royal}>
            <boxGeometry args={[3.42, 0.06, 1.62]} />
          </mesh>
          <mesh position={[0, -0.02, 0.68]} material={mats.glass}>
            <boxGeometry args={[2.95, 0.24, 0.04]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.68, 0.92]} material={mats.orange}>
        <boxGeometry args={[1.38, 0.09, 0.66]} />
      </mesh>
      <mesh position={[-0.54, 0.36, 1.16]} material={mats.sky}>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 12]} />
      </mesh>
      <mesh position={[0.54, 0.36, 1.16]} material={mats.sky}>
        <cylinderGeometry args={[0.05, 0.05, 0.6, 12]} />
      </mesh>
      <mesh position={[0, 0.36, 0.69]} material={mats.plum}>
        <boxGeometry args={[0.72, 0.44, 0.04]} />
      </mesh>
      {[
        [-1.78, 0.95],
        [1.82, 0.85],
        [-1.85, -0.6],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.16, z]}>
          <mesh position={[0, 0.16, 0]} material={mats.trunk}>
            <cylinderGeometry args={[0.03, 0.045, 0.32, 6]} />
          </mesh>
          <mesh position={[0, 0.42, 0]} material={mats.foliage}>
            <icosahedronGeometry args={[0.24, 1]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function SceneController({
  mode,
  reducedMotion,
  scrollProgressRef,
}: {
  mode: HeroStageMode;
  reducedMotion: boolean;
  scrollProgressRef: MutableRefObject<number>;
}) {
  const { gl, scene, camera, pointer } = useThree();
  const software = useMemo(() => isSoftwareGl(), []);

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    const disposeEnv = applyStudioEnvironment(gl, scene);
    return () => disposeEnv();
  }, [gl, scene]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (mode === 'campus') {
      _targetPos.set(2.85 + pointer.x * 0.9, 1.45 + pointer.y * 0.35, 5.4);
      _targetLook.set(0, 0.15, 0);
    } else {
      _targetPos.set(pointer.x * 0.72, pointer.y * 0.42, 5.85);
      _targetLook.set(0, 0, 0);
    }

    camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, 3.4, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, 3.4, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, 3.4, dt);

    _lookCurrent.x = THREE.MathUtils.damp(_lookCurrent.x, _targetLook.x, 3.4, dt);
    _lookCurrent.y = THREE.MathUtils.damp(_lookCurrent.y, _targetLook.y, 3.4, dt);
    _lookCurrent.z = THREE.MathUtils.damp(_lookCurrent.z, _targetLook.z, 3.4, dt);
    camera.lookAt(_lookCurrent);
  });

  return (
    <>
      <hemisphereLight args={['#FFFFFF', '#BFDBFE', 1.2]} />
      <directionalLight position={[5, 7, 6]} intensity={1.9} color="#FFF7ED" />
      <directionalLight position={[-5, 2, -4]} intensity={0.95} color="#93C5FD" />
      <pointLight position={[2, -2, 3]} intensity={1.0} color="#FDBA74" />

      <OfficialLogoMedallion
        visible={mode === 'logo'}
        software={software}
        reducedMotion={reducedMotion}
        scrollProgressRef={scrollProgressRef}
      />
      <ColourfulOrbitObjects reducedMotion={reducedMotion} scrollProgressRef={scrollProgressRef} />
      <ColourfulCampusModel visible={mode === 'campus'} reducedMotion={reducedMotion} />
    </>
  );
}

function LogoFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="animate-float-slow relative rounded-full border-4 border-[#F59E0B] bg-white p-2 shadow-2xl shadow-[#1D4ED8]/25">
        <img
          src={OFFICIAL_LOGO_URL}
          alt="Official Aryan Public School & Junior College Logo"
          width={288}
          height={288}
          decoding="async"
          className="h-60 w-60 rounded-full object-cover sm:h-72 sm:w-72"
        />
      </div>
    </div>
  );
}

export const LogoMedallion3D = memo(function LogoMedallion3D({
  mode,
  reducedMotion,
  scrollProgressRef,
}: LogoMedallion3DProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(wrapperRef, '120px 0px');
  const [ok, setOk] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    setOk(canUseWebGL());
  }, []);

  if (!ok || contextLost) {
    return <LogoFallback />;
  }

  const software = isSoftwareGl();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <div ref={wrapperRef} className="relative h-full w-full">
      <Canvas
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        dpr={software || isMobile ? 1 : [1, 1.5]}
        camera={{ position: [0, 0, 5.85], fov: 40, near: 0.1, far: 30 }}
        gl={{ antialias: !software, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          canvas.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            setContextLost(true);
          });
          canvas.addEventListener('webglcontextrestored', () => setContextLost(false));
        }}
      >
        <SceneController
          mode={mode}
          reducedMotion={reducedMotion}
          scrollProgressRef={scrollProgressRef}
        />
      </Canvas>
    </div>
  );
});
