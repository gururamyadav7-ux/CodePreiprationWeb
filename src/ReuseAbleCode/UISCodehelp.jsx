
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
    Text3D,
    Center,
    Float,
    Environment,
    Sparkles,
} from "@react-three/drei";

function LogoText() {
    const group = useRef();

    useFrame((state) => {
        if (group.current) {
            group.current.rotation.y =
                Math.sin(state.clock.elapsedTime * 0.5) * 0.12;
            group.current.rotation.x =
                Math.sin(state.clock.elapsedTime * 0.4) * 0.04;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.15} floatIntensity={0.3}>
            <group ref={group}>
                <Center>
                    <Text3D
                        font="/fonts/helvetiker_bold.typeface.json"
                        size={0.85}
                        height={0.22}
                        curveSegments={16}
                        bevelEnabled
                        bevelThickness={0.035}
                        bevelSize={0.025}
                        bevelSegments={5}
                    >
                        UISCODE
                        <meshPhysicalMaterial
                            color="#65d9ff"
                            metalness={0.85}
                            roughness={0.18}
                            emissive="#0066ff"
                            emissiveIntensity={0.4}
                            clearcoat={1}
                        />
                    </Text3D>
                </Center>
            </group>
        </Float>
    );
}

function Scene() {
    return (
        <>
            <ambientLight intensity={0.7} />
            <pointLight position={[3, 4, 5]} intensity={80} color="#00aaff" />
            <pointLight position={[-4, -2, 3]} intensity={60} color="#8b5cf6" />

            <LogoText />

            <Sparkles
                count={100}
                scale={8}
                size={2}
                speed={0.4}
                color="#38bdf8"
            />

            <Environment preset="city" />
        </>
    );
}

export default function UISCODELogo() {
    return (
        <div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#030712]">
            {/* Background glow */}
            <div className="absolute h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />
            <div className="absolute bottom-10 right-10 h-64 w-64 rounded-full bg-purple-600/20 blur-[120px]" />

            {/* 3D Canvas */}
            <div className="relative z-10 h-[400px] w-full max-w-5xl">
                <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
                    <Scene />
                </Canvas>
            </div>

            {/* Subtitle */}
            <div className="absolute bottom-20 z-20 text-center">
                <p className="text-sm font-semibold tracking-[0.6em] text-cyan-400">
                    DIGITAL INNOVATION
                </p>
                <p className="mt-3 text-xs tracking-[0.35em] text-slate-500">
                    CREATE • CODE • INNOVATE
                </p>
            </div>
        </div>
    );
}
