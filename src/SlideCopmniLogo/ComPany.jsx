import { useRef, useEffect } from "react";
import gsap from "gsap";

const ComPany = () => {
    const LogoRef = useRef(null)
    useEffect(() => {
        gsap.to(LogoRef.current, {
            xPercent: -50,
            duration: 15,
            ease: "linear",
            repeat: -1

        });
    }, []);
    return (
        <div className=" overflow-hidden w-[80%] py-5">
            <div ref={LogoRef} className=" text-gray-200 flex  gap-15 items-center justify-between">
                <div> <i></i><span className="text-3xl font-extrabold text-white">Netfilix</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Spotifi</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Google</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">AWS</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Youtube</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Instagram</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Whatsapp</span></div>
                {/* dublicate */}
                <div> <i></i><span className="text-3xl font-extrabold text-white">Netfilix</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Spotifi</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Google</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">AWS</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Youtube</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Instagram</span></div>
                <div> <i></i><span className="text-3xl font-extrabold text-white">Whatsapp</span></div>
            </div>
        </div>
    )
}

export default ComPany
