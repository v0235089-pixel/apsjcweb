import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useInViewport } from '../hooks/useInViewport';
import { applyStudioEnvironment, canUseWebGL, isSoftwareGl } from '../utils/webgl';

export const AmbientExperienceCanvas = memo(function AmbientExperienceCanvas({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inView = useInViewport(wrapperRef, '150px 0px');
  const [ok, setOk] = useState(true);

  useEffect(() => {
    setOk(canUseWebGL());
  }, []);

  if (!ok) return null;
  const software = isSoftwareGl();

  return (
    <div ref={wrapperRef} className="pointer-events-none absolute inset-0 opacity-75">
      <Canvas
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        dpr={1}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: !software, alpha: true, powerPreference: 'low-power' }}
      >
        <ColourfulAmbientObjects reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
});

function ColourfulAmbientObjects({ reducedMotion }: { reducedMotion: boolean }) {
  const { gl, scene } = useThree();
  const groupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.05;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    const disposeEnv = applyStudioEnvironment(gl, scene);
    return () => disposeEnv();
  }, [gl, scene]);

  const mats = useMemo(
    () => ({
      sky: new THREE.MeshStandardMaterial({ color: '#38BDF8', roughness: 0.2, metalness: 0.32 }),
      orange: new THREE.MeshStandardMaterial({ color: '#F97316', roughness: 0.22, metalness: 0.28 }),
      yellow: new THREE.MeshStandardMaterial({ color: '#FACC15', roughness: 0.22, metalness: 0.35 }),
      purple: new THREE.MeshStandardMaterial({ color: '#A78BFA', roughness: 0.24, metalness: 0.32 }),
    }),
    [],
  );

  useEffect(() => {
    return () => Object.values(mats).forEach((m) => m.dispose());
  }, [mats]);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.z = t * 0.04;
    groupRef.current.rotation.y = Math.sin(t * 0.22) * 0.18;
  });

  return (
    <>
      <hemisphereLight args={['#FFFFFF', '#1E3A8A', 0.95]} />
      <directionalLight position={[5, 5, 5]} intensity={1.6} color="#FFFFFF" />
      <group ref={groupRef}>
        <mesh position={[-3.3, 1.0, -1.2]} rotation={[0.5, 0.8, 0]} material={mats.yellow}>
          <torusGeometry args={[0.72, 0.09, 12, 36]} />
        </mesh>
        <mesh position={[3.3, -0.7, -1.0]} rotation={[0.3, 0.5, 0.2]} material={mats.orange}>
          <octahedronGeometry args={[0.58, 0]} />
        </mesh>
        <mesh position={[1.2, 1.5, -1.8]} material={mats.sky}>
          <icosahedronGeometry args={[0.42, 0]} />
        </mesh>
        <mesh position={[-1.8, -1.3, -1.5]} material={mats.purple}>
          <sphereGeometry args={[0.36, 16, 16]} />
        </mesh>
      </group>
    </>
  );
}
