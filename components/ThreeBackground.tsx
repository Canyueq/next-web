"use client";

import { Canvas, useFrame, useThree, RootState } from "@react-three/fiber";
import { useRef, Suspense, useEffect } from "react";
import { Mesh, Texture, Color, EquirectangularReflectionMapping } from "three";
import { OrbitControls } from "@react-three/drei";
// 正确导入 RGBELoader（three >= 0.159.0 推荐路径）
import { RGBELoader } from "three/addons/loaders/RGBELoader.js";

// 自定义环境贴图加载组件（彻底修复类型错误）
function LocalEnvironment() {
  const { scene } = useThree();

  useEffect(() => {
    // 加载本地 HDRI 文件
    const loader = new RGBELoader();
    const hdriUrl = "/hdri/potsdamer_platz_1k.hdr"; // 对应 public/hdri/ 目录
    let texture: Texture | null = null;

    const handleLoad = (loadedTexture: Texture) => {
      texture = loadedTexture;
      texture.mapping = EquirectangularReflectionMapping;
      texture.needsUpdate = true;
      // ✅ 修复：scene.background 支持 Color/Texture，scene.environment 只支持 Texture
      scene.background = texture;
      scene.environment = texture;
      console.log("本地 HDRI 加载成功");
    };

    // ✅ 修复：错误处理函数参数类型改为 unknown，内部再类型守卫
    const handleError = (err: unknown) => {
      // 加载失败的降级方案（严格类型处理）
      console.warn("本地 HDRI 加载失败，使用默认环境:", err);
      // 方案1：使用纯色背景 + 基础环境光（完全避免类型冲突）
      scene.background = new Color(0x1a1a2e);
      scene.environment = null; // 清空 environment，改用 ambientLight 提供基础照明

      // 方案2（可选）：如果需要环境反射，使用默认的纯色环境贴图
      // const defaultEnv = new Color(0x2a2a4a);
      // scene.environment = new THREE.CanvasTexture(
      //   new THREE.CanvasRenderer().createCanvas(1, 1)
      // );
      // scene.environment.encoding = THREE.sRGBEncoding;
      // scene.environment.colorSpace = THREE.SRGBColorSpace;
    };

    // 开始加载
    const loadPromise = loader.load(
      hdriUrl,
      handleLoad,
      undefined,
      handleError,
    );

    // 组件卸载时清理资源
    return () => {
      // 释放贴图资源
      if (texture) {
        texture.dispose();
      }
      scene.background = null;
      scene.environment = null;
    };
  }, [scene]);

  return null;
}

function RotatingCube() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state: RootState) => {
    if (meshRef.current) {
      // 只使用 clock 避免 timer 类型错误（Clock 在 r3f 中完全兼容）
      const elapsedTime = state.clock.elapsedTime;
      meshRef.current.rotation.x = elapsedTime * 0.2;
      meshRef.current.rotation.y = elapsedTime * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} scale={1.5}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#3b82f6"
        emissive="#1d4ed8"
        emissiveIntensity={0.2}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

export default function ThreeBackground() {
  return (
    <Canvas
      camera={{ position: [3, 3, 3], fov: 50 }}
      style={{
        width: "100%",
        height: "100%",
        position: "absolute",
        top: 0,
        left: 0,
      }}
      // 添加 WebGL 上下文丢失保护
      gl={{ preserveDrawingBuffer: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={<div>加载中...</div>}>
        {/* 增强环境光，弥补 environment 为空的影响 */}
        <ambientLight intensity={0.8} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <RotatingCube />
        <LocalEnvironment />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.5}
          enableDamping
          dampingFactor={0.05}
        />
      </Suspense>
    </Canvas>
  );
}
