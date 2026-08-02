import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, Line, Edges } from '@react-three/drei';
import * as THREE from 'three';

interface NetworkSceneProps {
  isMobile?: boolean;
}

export const NetworkScene: React.FC<NetworkSceneProps> = ({ isMobile = false }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  // Generate random nodes
  const nodeCount = isMobile ? 15 : 40;
  const nodes = useMemo(() => {
    return Array.from({ length: nodeCount }).map(() => {
      const radius = isMobile ? 3 : 5 + Math.random() * 3;
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      return new THREE.Vector3(x, y, z);
    });
  }, [nodeCount, isMobile]);

  // Generate connection lines between close nodes and core
  const lines = useMemo(() => {
    const connections: [THREE.Vector3, THREE.Vector3][] = [];
    
    nodes.forEach((node, i) => {
      // Connect to core sometimes
      if (Math.random() > 0.5) {
        connections.push([node, new THREE.Vector3(0, 0, 0)]);
      }
      
      // Connect to nearby nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const distance = node.distanceTo(nodes[j]);
        if (distance < (isMobile ? 3 : 4) && Math.random() > 0.6) {
          connections.push([node, nodes[j]]);
        }
      }
    });
    return connections;
  }, [nodes, isMobile]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;
      
      // Subtle parallax based on mouse
      const targetX = (state.pointer.x * Math.PI) / 10;
      const targetY = (state.pointer.y * Math.PI) / 10;
      
      groupRef.current.rotation.y += (targetX - groupRef.current.rotation.y) * 0.02;
      groupRef.current.rotation.x += (-targetY - groupRef.current.rotation.x) * 0.02;
    }
    
    if (coreRef.current) {
      coreRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      coreRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Server/Core */}
      <Box ref={coreRef} args={[1.5, 1.5, 1.5]}>
        <meshStandardMaterial color="#1f1f1f" />
        <Edges scale={1.05} color="#39ff14" opacity={0.8} transparent />
      </Box>

      {/* Glow effect for core */}
      <Sphere args={[1.2, 32, 32]}>
        <meshBasicMaterial color="#39ff14" transparent opacity={0.1} />
      </Sphere>

      {/* Nodes */}
      {nodes.map((pos, i) => (
        <Sphere key={i} position={pos} args={[0.08, 16, 16]}>
          <meshBasicMaterial color={Math.random() > 0.5 ? '#39ff14' : '#ffffff'} />
        </Sphere>
      ))}

      {/* Connections */}
      {lines.map((line, i) => (
        <Line
          key={i}
          points={line}
          color="#39ff14"
          opacity={0.15}
          transparent
          lineWidth={1}
        />
      ))}
    </group>
  );
};
