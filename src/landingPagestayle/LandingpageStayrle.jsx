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
import PremiumSearch from "../SerchFolder/SearchBaar";
import AnimatedSettings from "./Setting";
import PremiumButton from "../ReuseAbleCode/Button";
import PremiumButtonLogin from "../ReuseAbleCode/ButtonLogin";



const LandingPage = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const cardRef = useRef(null);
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
    return (
        <div className="w-full overflow-hidden bg-slate-950 text-white">
            {/* ================= NAVBAR ================= */}
            <nav className=" border-b relative h-auto border-slate-700 z-50 mx-auto flex  items-center justify-between px-6 py-3 lg:px-8">

                {/* Logo */}
                <div className="flex items-center gap-2">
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

                <div className={`md:h-full md:block flex flex-col md:flex md:items-center md:flex-row bg-slate-950 md:gap-4 justify-start  items-center md:gap-0 gap-6 w-full absolute right-0 top-0 h-[100vh] pt-10 md:pt-0 md:place-content-end md:static md:w-auto ${isOpen ? "block" : "hidden"}`}>
                    <i>
                        <div className="flex md:hidden absolute right-6 top-6 h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30">
                            <GoX
                                size={30}
                                className="cursor-pointer md:hidden"
                                onClick={() => setIsOpen(false)}
                            />
                        </div>
                    </i>

                    <div className="flex items-center justify-center w-full md:w-auto px-10 md:px-0 mt-4 md:mt-0">
                        <PremiumSearch />
                    </div>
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
                            className=""
                            disabled={false}
                        />
                        <button onClick={() => navigate("/register")} className="ml-4 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 shadow-yellow-500/30 px-5 py-2.5 cursor-pointer text-sm font-medium text-black transition hover:bg-amber-500 hover:shadow-lg">
                            Sign up
                        </button>
                    </div>
                    <i
                        onClick={() => navigate("/Settings")} className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-red-600 shadow-lg shadow-blue-500/30 cursor-pointer">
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
                        <div className=" absolute top-0 left-0 bg-slate-950/5 z-20 w-full h-full">

                        </div>
                    </div>
                    <div className=" absolute top-0 w-full h-full">
                        <ParticleAnimation />
                    </div>
                    <div className=" absolute top-0 z-30 w-full h-full">
                        <div ref={cardRef} className=" bg-black/70 h-[70vh] lg:ml-5 rounded-xl border border-slate-700 lg:w-[30%] ml-2 w-[95%] flex flex-col items-center justify-center gap-8 lg:px-20 mt-20">
                            <h1 className="text-5xl font-extrabold text-yellow-500 text-shadow-white">UIS<span className=" text-3xl text-white">code</span><span className=" text-white text-2xl">help</span><span className=" bg-orange-600 w-[5px] h-[5px] "></span></h1>
                            <p className=" text-center">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt quia similique aut magnam quam perspiciatis minima adipisci. Harum exercitationem debitis commodi veritatis libero? Est, minima a maiores accusantium minus omnis.
                            </p>
                            <div className=" flex lg:gap-3 gap-2">
                                {/* Navbar Button */}
                                <button onClick={() => navigate("/web-app-CardStore")} className=" rounded-xl border hover:scale-110 border-slate-700 bg-white/5 px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:border-blue-500 hover:bg-blue-500/10 md:block">
                                    Get Started
                                </button>
                                {/* Navbar Button */}
                                <PremiumButton children="Demo Video" color="orange" onClick={() => navigate("/video-demo")} />
                            </div>
                        </div>
                    </div>
                </div>

                <HerosectioneSecond />


                {/* Glow */}
                <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
                <div className="absolute right-0 top-40 -z-10 h-72 w-72 rounded-full bg-purple-600/20 blur-[100px]" />
                {/* ================= HERO CARD ================= */}
                <div className="relative mx-auto mt-10 max-w-5xl">

                    {/* Glow */}
                    <div className="absolute -inset-5 -z-10 rounded-[35px] bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 blur-2xl" />

                    <div className=" mb-10 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] shadow-2xl backdrop-blur-xl">

                        {/* Browser Header */}
                        <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                            <span className="h-3 w-3 rounded-full bg-red-400/80" />
                            <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
                            <span className="h-3 w-3 rounded-full bg-green-400/80" />

                            <div className="mx-auto hidden h-7 w-1/2 rounded-md bg-white/5 sm:block" />
                        </div>

                        {/* Dashboard */}
                        <div className="grid gap-5 p-5 sm:grid-cols-3 sm:p-8">

                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                                <p className="text-sm text-slate-400">Revenue</p>
                                <h3 className="mt-3 text-3xl font-bold">$48.2K</h3>

                                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
                                    <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                                <p className="text-sm text-slate-400">Growth</p>
                                <h3 className="mt-3 text-3xl font-bold">+32%</h3>

                                <div className="mt-5 flex items-end gap-1">
                                    {[30, 45, 35, 65, 50, 80, 70, 95].map((height, index) => (
                                        <div
                                            key={index}
                                            style={{ height: `${height}px` }}
                                            className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600 to-purple-400"
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                                <p className="text-sm text-slate-400">Users</p>
                                <h3 className="mt-3 text-3xl font-bold">18.4K</h3>

                                <div className="mt-5 flex -space-x-2">
                                    {["A", "B", "C", "D", "E"].map((user) => (
                                        <div
                                            key={user}
                                            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-950 bg-gradient-to-br from-blue-400 to-purple-500 text-xs font-bold"
                                        >
                                            {user}
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* ================= STATS ================= */}
            <section className="border-y border-white/10 bg-white/[0.02]">
                <div className="mx-auto grid max-w-7xl grid-cols-2 px-6 py-12 md:grid-cols-4 lg:px-8">

                    {[
                        ["10K+", "Active Users"],
                        ["99.9%", "Uptime"],
                        ["150+", "Countries"],
                        ["24/7", "Support"],
                    ].map(([number, label]) => (
                        <div key={label} className="border-white/10 text-center md:border-r last:border-0">
                            <h3 className="text-3xl font-bold sm:text-4xl">
                                {number}
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                                {label}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* ================= FEATURES ================= */}
            <section
                id="features"
                className="mx-auto max-w-7xl px-6 py-24 lg:px-8"
            >

                <div className="mx-auto max-w-2xl text-center">

                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
                        Powerful Features
                    </p>

                    <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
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

