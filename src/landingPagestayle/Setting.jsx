
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Settings } from "lucide-react";

export default function AnimatedSettings() {
    const iconRef = useRef(null);

    useEffect(() => {
        const animation = gsap.to(iconRef.current, {
            rotation: 360,
            scale: 1.2,
            duration: 2,
            ease: "power1.inOut",
            repeat: -1,
            yoyo: true,
        });

        return () => animation.kill();
    }, []);

    return (
        <div className="flex items-center justify-center">
            <Settings
                ref={iconRef}
                size={25}
                strokeWidth={1.8}
                className="text-white"
            />
        </div>
    );
}
