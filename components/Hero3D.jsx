import dynamic from "next/dynamic";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { useRef, useMemo } from "react";

function Cup() {
  const ref = useRef();
  // Lathe profile points to form a cup
  const points = useMemo(() => {
    const pts = [];
    pts.push(new THREE.Vector2(0, 0));
    pts.push(new THREE.Vector2(0.2, 0.05));
    pts.push(new THREE.Vector2(0.25, 0.1));
    pts.push(new THREE.Vector2(0.3, 0.15));
    pts.push(new THREE.Vector2(0.35, 0.2));
    pts.push(new THREE.Vector2(0.38, 0.7));
    pts.push(new THREE.Vector2(0.36, 0.8));
    pts.push(new THREE.Vector2(0.34, 0.85));
    pts.push(new THREE.Vector2(0.3, 0.9));
    return pts;
  }, []);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.5;
  });

  return (
    <group rotation={[0.2, 0.6, 0]}>
      <mesh ref={ref} castShadow receiveShadow position={[0, 0.4, 0]}>
        <latheGeometry args={[points, 96]} />
        <meshPhysicalMaterial
          color="#f6efe8"
          metalness={0.1}
          roughness={0.25}
          clearcoat={1}
          clearcoatRoughness={0.12}
          sheen={1}
          sheenColor={"#fff"}
        />
      </mesh>
      {/* handle */}
      <mesh position={[0.38, 0.55, 0]} rotation={[0, Math.PI/2, 0]}>
        <torusGeometry args={[0.12, 0.035, 24, 48]} />
        <meshPhysicalMaterial color="#f6efe8" roughness={0.25} metalness={0.1} />
      </mesh>
      {/* plate */}
      <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.02, 64]} />
        <meshStandardMaterial color="#ead9c6" />
      </mesh>
      {/* coffee surface */}
      <mesh position={[0, 0.88, 0]} rotation={[-Math.PI/2, 0, 0]}>
        <ringGeometry args={[0.0, 0.28, 64]} />
        <meshStandardMaterial color="#3b241a" roughness={0.6} />
      </mesh>
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [1.8, 1.2, 2.4], fov: 45 }} shadows>
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 4, 3]} intensity={1.2} castShadow />
      <Environment preset="city" />
      <Cup />
    </Canvas>
  );
}

const Hero3D = dynamic(() => Promise.resolve(Scene), { ssr: false });
export default Hero3D;
