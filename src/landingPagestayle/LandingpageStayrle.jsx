import { useNavigate } from "react-router-dom";
import { SiGooglesummerofcode } from "react-icons/si";
import {
    CheckCircle2,
    Zap,
    ShieldCheck,
    Code2,
} from "lucide-react";
import { useState } from "react";

import { GoX } from "react-icons/go";
import { IoReorderThree } from "react-icons/io5";
import bgUis from "../assets/bglogo.jpeg"
import ParticleAnimation from "../Particale-Animation/Partical";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import HerosectioneSecond from "../HerosectionPage/HerosectioneSecond";
import AnimatedSettings from "./Setting";
import PremiumButton from "../ReuseAbleCode/Button";
import PremiumButtonLogin from "../ReuseAbleCode/ButtonLogin";



const LandingPage = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const cardRef = useRef(null);
    const LogoRef = useRef(null)
    useEffect(() => {
        gsap.fromTo(
            cardRef.current,
            {
                y: -100,
                opacity: 0,
                scale: 0.9,
            },
            {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1,
                ease: "bounce.out",
            }
        );
    }, []);
    useEffect(() => {
        gsap.fromTo(
            LogoRef.current,
            {
                y: 450,
                x: 600,
                opacity: 0,
                scale: 0.9,
            },
            {
                y: 0,
                x: 0,
                opacity: 1,
                scale: 1,
                duration: 4,
                ease: "bounce.out",
            }
        );
    }, []);
    return (
        <div className="w-full overflow-hidden text-white">
            {/* ================= NAVBAR ================= */}
            <nav className=" border-b relative h-auto border-slate-700 z-50 mx-auto flex  items-center justify-between px-6 py-3 lg:px-8">
                {/* Logo */}
                <div ref={LogoRef} className="flex items-center gap-2">
                    <div className="flex lg:h-10 lg:w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30">
                        <SiGooglesummerofcode size={35} />
                    </div>

                    <span className="text-xl font-bold tracking-tight">
                        UIScodeHelp<span className="text-blue-400">.</span>
                    </span>
                </div>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30">
                        <IoReorderThree size={35} />
                    </div>
                </button>

                <div className={`md:h-full md:block bg-black flex flex-col md:flex md:items-center md:flex-row md:gap-4 justify-start  items-center md:gap-0 gap-6 w-full absolute right-0 top-0 h-[100vh] pt-10 md:pt-0 md:place-content-end md:static md:w-auto ${isOpen ? "block" : "hidden"}`}>
                    <i>
                        <div className="flex md:hidden absolute right-6 top-6 h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30">
                            <GoX
                                size={30}
                                className="cursor-pointer md:hidden"
                                onClick={() => setIsOpen(false)}
                            />
                        </div>
                    </i>
                    {/* Desktop Links */}
                    <div className=" items-center font-medium justify-center w-full md:w-auto gap-8 flex flex-col md:flex-row md:flex">
                        <a href="#home" className="text-sm text-slate-300 transition hover:text-white">
                            Home
                        </a>

                        <a href="#features" className="text-sm text-slate-300 transition hover:text-white">
                            Features
                        </a>

                        <a href="#about" className="text-sm text-slate-300 transition hover:text-white">
                            About
                        </a>

                        <a href="#pricing" className="text-sm text-slate-300 transition hover:text-white">
                            Pricing
                        </a>
                    </div>

                    {/* login input button */}
                    <div className=" flex items-center justify-center md:justify-start gap-6 md:gap-2">
                        <PremiumButtonLogin
                            children="Login"
                            onClick={() => navigate("/login")}
                            type="button"
                            className=" bg-green-600"
                            disabled={false}
                        />
                        <PremiumButtonLogin
                            children="Sign-Up"
                            onClick={() => navigate("/register")}
                            type="button"
                            className=" bg-blue-700 text-white font-bold"
                            disabled={false}
                        />
                    </div>
                    <i
                        onClick={() => navigate("/Settings")} className="flex items-center justify-center w-10 h-10 rounded-xl shadow-lg shadow-blue-500/30 cursor-pointer">
                        <AnimatedSettings />
                    </i>


                </div>
            </nav>

            {/* ================= HERO ================= */}
            <section
                id="home"
                className="relative w-full"
            >
                <div className=" relative w-full h-screen ">
                    <div className="w-full relative">
                        <img src={bgUis} alt="" className=" w-full" />
                        <div className=" absolute top-0 left-0 z-20 w-full h-full">

                        </div>
                    </div>
                    <div className=" absolute top-0 w-full h-full">
                        <ParticleAnimation />
                    </div>
                    <div className=" absolute top-0 z-30 w-full h-full">
                        <div ref={cardRef} className=" bg-black/70 h-[70vh] lg:ml-5 rounded-xl border border-slate-700 lg:w-[30%] ml-2 w-[95%] flex flex-col items-center justify-center gap-8 lg:px-20 mt-20">
                            <h1 className="text-5xl font-extrabold text-orange-600 text-shadow-white">UIS<span className=" text-3xl text-white">code</span><span className=" text-white text-2xl">help</span><span className=" bg-orange-600 w-[5px] h-[5px] "></span></h1>
                            <p className=" text-center">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt quia similique aut magnam quam perspiciatis minima adipisci. Harum exercitationem debitis commodi veritatis libero? Est, minima a maiores accusantium minus omnis.
                            </p>
                            <div className=" flex lg:gap-3 gap-2">
                                {/* Navbar Button */}
                                <button onClick={() => navigate("/web-app-CardStore")} className=" rounded-xl border hover:scale-110 border-slate-700 bg-white/5 px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:border-blue-500 hover:bg-blue-500/10 md:block">
                                    Get Started
                                </button>
                                {/* Navbar Button */}
                                <PremiumButton children="Demo Video" color="blue" onClick={() => navigate("/video-demo")} />
                            </div>
                        </div>
                    </div>
                </div>
                <HerosectioneSecond />
            </section>
            {/* ================= FEATURES ================= */}
            <section
                id="features"
                className="mx-auto max-w-7xl"
            >
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
                        Everything you need
                    </h2>

                    <p className="mt-5 text-slate-400">
                        A complete toolkit to turn your ideas into premium digital
                        experiences.
                    </p>

                </div>

                <div className="mt-16 grid gap-6 md:grid-cols-3">

                    {[
                        {
                            icon: <Zap />,
                            title: "Lightning Fast",
                            text: "Optimized performance for fast loading and smooth interactions.",
                        },
                        {
                            icon: <ShieldCheck />,
                            title: "Secure by Design",
                            text: "Modern security practices keep your data and users protected.",
                        },
                        {
                            icon: <Code2 />,
                            title: "Developer Friendly",
                            text: "Clean architecture and modern tools make development easier.",
                        },
                    ].map((feature) => (
                        <div
                            key={feature.title}
                            className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:bg-white/[0.06]"
                        >

                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 transition group-hover:scale-110">
                                {feature.icon}
                            </div>

                            <h3 className="mt-7 text-xl font-bold">
                                {feature.title}
                            </h3>

                            <p className="mt-3 leading-7 text-slate-400">
                                {feature.text}
                            </p>

                            <div className="mt-6 flex items-center gap-2 text-sm text-slate-300">
                                <CheckCircle2 size={16} className="text-blue-400" />
                                Built for modern web
                            </div>

                        </div>
                    ))}

                </div>
            </section>
        </div>
    );
};

export default LandingPage;

