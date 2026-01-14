"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// Custom shader material for fluid/smoke effect
const vertexShader = `
  varying vec2 vUv;
  varying float vElevation;
  
  uniform float uTime;
  uniform vec2 uMouse;
  
  // Simplex noise function
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x;
    p1 *= norm.y;
    p2 *= norm.z;
    p3 *= norm.w;
    
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }
  
  void main() {
    vUv = uv;
    
    vec3 pos = position;
    
    // Mouse influence
    float mouseInfluence = 1.0 - smoothstep(0.0, 0.5, distance(uv, uMouse));
    
    // Layered noise for organic movement
    float noise1 = snoise(vec3(pos.x * 2.0, pos.y * 2.0, uTime * 0.3));
    float noise2 = snoise(vec3(pos.x * 4.0, pos.y * 4.0, uTime * 0.5)) * 0.5;
    float noise3 = snoise(vec3(pos.x * 8.0, pos.y * 8.0, uTime * 0.7)) * 0.25;
    
    float elevation = (noise1 + noise2 + noise3) * 0.15;
    elevation += mouseInfluence * 0.1;
    
    pos.z = elevation;
    vElevation = elevation;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;
  varying float vElevation;
  
  uniform float uTime;
  
  void main() {
    // Monochrome palette - shades of grey
    float intensity = (vElevation + 0.15) / 0.3;
    intensity = clamp(intensity, 0.0, 1.0);
    
    // Subtle gradient from dark to slightly lighter
    vec3 darkColor = vec3(0.02, 0.02, 0.025);
    vec3 lightColor = vec3(0.08, 0.08, 0.09);
    
    vec3 color = mix(darkColor, lightColor, intensity);
    
    // Add subtle grid lines (topographic effect)
    float gridX = abs(sin(vUv.x * 50.0 + uTime * 0.1));
    float gridY = abs(sin(vUv.y * 50.0 + uTime * 0.1));
    float grid = max(
      smoothstep(0.95, 1.0, gridX),
      smoothstep(0.95, 1.0, gridY)
    ) * 0.03;
    
    color += vec3(grid);
    
    // Fade edges
    float edgeFade = smoothstep(0.0, 0.3, vUv.x) * 
                     smoothstep(1.0, 0.7, vUv.x) *
                     smoothstep(0.0, 0.3, vUv.y) * 
                     smoothstep(1.0, 0.7, vUv.y);
    
    gl_FragColor = vec4(color, edgeFade * 0.8);
  }
`;

function ShaderPlane() {
  const meshRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    }),
    []
  );

  useFrame((state) => {
    if (meshRef.current) {
      const material = meshRef.current.material as THREE.ShaderMaterial;
      material.uniforms.uTime.value = state.clock.elapsedTime;

      // Smooth mouse following
      const mouse = state.pointer;
      const currentMouse = material.uniforms.uMouse.value;
      currentMouse.x += (mouse.x * 0.5 + 0.5 - currentMouse.x) * 0.05;
      currentMouse.y += (mouse.y * 0.5 + 0.5 - currentMouse.y) * 0.05;
    }
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 4, 0, 0]} position={[0, 0, -2]}>
      <planeGeometry args={[viewport.width * 2, viewport.height * 2, 64, 64]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

interface ShaderBackgroundProps {
  className?: string;
}

export function ShaderBackground({ className }: ShaderBackgroundProps) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.2]}
        gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      >
        <ShaderPlane />
      </Canvas>
    </div>
  );
}
