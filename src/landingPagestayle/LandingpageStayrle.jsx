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

import {
    UserRound, Store, Wallet, Bell,
    Package, MessageCircle, Globe, Headphones,
    Settings, LogOut, ChevronRight, X, Menu,
    Moon, Sun, Camera, Lock,
    Smartphone, Eye,
} from "lucide-react";

const menuItems = [
    { title: "Account Settings", icon: UserRound, desc: "Manage your personal information" },
    { title: "Seller Settings", icon: Store, desc: "Manage your seller profile" },
    { title: "Buyer Settings", icon: Package, desc: "Your purchases and wishlist" },
    { title: "Payments & Wallet", icon: Wallet, desc: "Bank account and transactions" },
    { title: "Notifications", icon: Bell, desc: "Manage notification preferences" },
    { title: "Security & Privacy", icon: ShieldCheck, desc: "Password and account security" },
    { title: "My Listings", icon: Package, desc: "Manage websites and apps" },
    { title: "Chat Settings", icon: MessageCircle, desc: "Manage messages and chats" },
    { title: "General Settings", icon: Globe, desc: "Language, currency and theme" },
    { title: "Help & Support", icon: Headphones, desc: "Get help and support" },
];

const LandingPage = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const cardRef = useRef(null);
    const [active, setActive] = useState("Account Settings");
    const [dark, setDark] = useState(true);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [setting, setSetting] = useState(false);
    const [notifications, setNotifications] = useState({
        email: true,
        sms: false,
        push: true,
        orders: true,
        offers: false,
    });

    const pageRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".sidebar-item", {
                x: -25,
                opacity: 0,
                duration: 0.5,
                stagger: 0.06,
                ease: "power3.out",
            });

            gsap.from(".main-card", {
                y: 30,
                opacity: 0,
                duration: 0.7,
                stagger: 0.12,
                ease: "power3.out",
            });

            gsap.from(".profile-header", {
                y: -20,
                opacity: 0,
                duration: 0.6,
            });
        }, pageRef);

        return () => ctx.revert();
    }, [active]);

    const toggle = (key) => {
        setNotifications(prev => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const isDark = dark;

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
                        <button onClick={() => navigate("/login")} className="rounded-full border border-slate-700 bg-white/5 px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:border-blue-500 hover:bg-blue-500/10">
                            Log in
                        </button>
                        <button onClick={() => navigate("/register")} className="ml-4 rounded-full bg-blue-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-600">
                            Sign up
                        </button>
                    </div>

                    {/* Navbar Button */}
                    <button onClick={() => navigate("/web-app-CardStore")} className="hidden rounded-full border border-slate-700 bg-white/5 px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:border-blue-500 hover:bg-blue-500/10 md:block">
                        Get Started
                    </button>

                    <i
                        onClick={() => setSetting(!setting)} className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30 cursor-pointer">
                        <AnimatedSettings />
                    </i>
                    {setting ? <div className="flex md:absolute top-full  items-center justify-center w-full md:w-auto md:px-0 mt-4 md:mt-0">
                        <div
                            ref={pageRef}
                            className={`${isDark ? "dark" : ""} w-full h-auto bg-[#f5f6fa] dark:bg-[#090b14] text-slate-900 dark:text-white transition-colors duration-300`}
                        >
                            <div className="min-h-screen bg-[#f5f6fa] dark:bg-[#090b14] text-slate-900 dark:text-white transition-colors duration-300">
                                {/* Mobile Navbar */}
                                <header className="lg:hidden flex items-center justify-between p-5 bg-white dark:bg-[#111522] border-b dark:border-white/10">
                                    <h1 className="text-xl font-bold">Settings<span className="text-violet-500">.</span></h1>
                                    <button onClick={() => setMobileOpen(!mobileOpen)}>
                                        {mobileOpen ? <X /> : <Menu />}
                                    </button>
                                </header>

                                <div className="max-w-[1600px] mx-auto flex min-h-screen">

                                    {/* Sidebar */}
                                    <aside className={`
            fixed lg:sticky top-0 left-0 z-40
            w-[280px] h-screen
            bg-white dark:bg-[#10131f]
            border-r border-slate-200 dark:border-white/10
            p-5 flex flex-col
            transition-transform duration-300
            ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
          `}>

                                        <div className="flex items-center gap-3 mb-10 px-2">
                                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                                                <Store className="text-white" />
                                            </div>
                                            <div>
                                                <h1 className="text-xl font-extrabold">Market<span className="text-violet-500">Hub</span></h1>
                                                <p className="text-xs text-slate-400">Marketplace Dashboard</p>
                                            </div>
                                        </div>

                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest px-3 mb-4">
                                            Menu
                                        </p>

                                        <nav className="flex-1 space-y-1 overflow-y-auto">
                                            {menuItems.map((item) => {
                                                const Icon = item.icon;
                                                const selected = active === item.title;
                                                return (
                                                    <button
                                                        key={item.title}
                                                        onClick={() => {
                                                            setActive(item.title);
                                                            setMobileOpen(false);
                                                        }}
                                                        className={`sidebar-item w-full flex items-center gap-3 p-3 rounded-xl text-sm transition-all ${selected
                                                            ? "bg-violet-600 shadow-lg text-white shadow-violet-600/20"
                                                            : " text-white hover:bg-violet-50 dark:hover:bg-white/5 hover:text-violet-500"
                                                            }`}
                                                    >
                                                        <Icon size={19} />
                                                        <span className="font-medium flex-1 text-left text-white">{item.title}</span>
                                                        {selected && <ChevronRight size={16} />}
                                                    </button>
                                                );
                                            })}
                                        </nav>

                                        <div className="mt-5 p-4 rounded-2xl bg-violet-50 dark:bg-violet-500/10">
                                            <div className="flex items-center gap-2 text-violet-500 mb-2">
                                                <Headphones size={18} />
                                                <span className="font-semibold text-sm">Need Help?</span>
                                            </div>
                                            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                                                Our support team is here for you.
                                            </p>
                                            <button className="text-xs font-bold text-violet-500">
                                                Contact Support →
                                            </button>
                                        </div>
                                    </aside>

                                    {/* Main Content */}
                                    <main className="flex-1 min-w-0 p-4 md:p-8 lg:p-10">

                                        {/* Header */}
                                        <div className="profile-header flex flex-col md:flex-row md:items-center justify-between gap-5 mb-9">
                                            <div>
                                                <p className="text-sm text-slate-400 mb-2">
                                                    Dashboard / Settings
                                                </p>
                                                <h2 className="text-3xl font-extrabold">{active}</h2>
                                                <p className="text-sm text-slate-400 mt-2">
                                                    Manage your marketplace account and preferences.
                                                </p>
                                            </div>

                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => setDark(!dark)}
                                                    className="w-11 h-11 rounded-xl bg-white dark:bg-[#171b2b] border border-slate-200 dark:border-white/10 flex items-center justify-center hover:scale-105 transition"
                                                >
                                                    {dark ? <Sun size={19} /> : <Moon size={19} />}
                                                </button>

                                                <div className="flex items-center gap-3 bg-white dark:bg-[#171b2b] border border-slate-200 dark:border-white/10 p-2 pr-4 rounded-xl">
                                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center text-white font-bold">
                                                        A
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold">Admin User</p>
                                                        <p className="text-xs text-slate-400">Super Admin</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Profile Card */}
                                        <div className="main-card bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/10 rounded-2xl p-6 mb-6">
                                            <div className="flex flex-col sm:flex-row items-center gap-5">
                                                <div className="relative">
                                                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-3xl text-white font-bold">
                                                        A
                                                    </div>
                                                    <button className="absolute -bottom-2 -right-2 bg-white dark:bg-slate-700 rounded-full p-2 shadow-lg">
                                                        <Camera size={15} />
                                                    </button>
                                                </div>
                                                <div className="flex-1 text-center sm:text-left">
                                                    <h3 className="text-xl font-bold">Admin User</h3>
                                                    <p className="text-sm text-slate-400">admin@example.com</p>
                                                    <div className="mt-2 inline-flex items-center gap-2 text-xs font-semibold text-emerald-500 bg-emerald-500/10 px-3 py-1 rounded-full">
                                                        <ShieldCheck size={14} /> Verified Account
                                                    </div>
                                                </div>
                                                <button className="px-5 py-3 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold transition">
                                                    Edit Profile
                                                </button>
                                            </div>
                                        </div>

                                        {/* Settings Content */}
                                        {active === "Account Settings" && (
                                            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                                                <div className="main-card xl:col-span-2 bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/10 rounded-2xl p-6">
                                                    <div className="mb-6">
                                                        <h3 className="text-lg font-bold">Personal Information</h3>
                                                        <p className="text-sm text-slate-400 mt-1">Update your personal details.</p>
                                                    </div>

                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                        {[
                                                            ["Full Name", "Admin User"],
                                                            ["Email Address", "admin@example.com"],
                                                            ["Phone Number", "+91 9876543210"],
                                                            ["Username", "admin123"],
                                                        ].map(([label, value]) => (
                                                            <div key={label}>
                                                                <label className="text-sm text-slate-400 block mb-2">{label}</label>
                                                                <input
                                                                    defaultValue={value}
                                                                    className="w-full bg-slate-50 dark:bg-[#1a2030] border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 outline-none focus:border-violet-500 transition text-sm"
                                                                />
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="flex justify-end mt-7">
                                                        <button className="px-6 py-3 bg-violet-600 hover:bg-violet-700 rounded-xl text-white text-sm font-semibold">
                                                            Save Changes
                                                        </button>
                                                    </div>
                                                </div>

                                                <div className="main-card bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/10 rounded-2xl p-6">
                                                    <h3 className="font-bold mb-5">Account Security</h3>
                                                    <div className="space-y-5">
                                                        {[
                                                            [Lock, "Password", "Last changed 30 days ago"],
                                                            [Smartphone, "Two Factor Auth", "Extra account security"],
                                                            [Eye, "Login Activity", "Manage active devices"],
                                                        ].map(([Icon, title, desc]) => (
                                                            <div key={title} className="flex items-center gap-3">
                                                                <div className="p-3 bg-violet-500/10 text-violet-500 rounded-xl">
                                                                    <Icon size={19} />
                                                                </div>
                                                                <div className="flex-1">
                                                                    <p className="text-sm font-semibold">{title}</p>
                                                                    <p className="text-xs text-slate-400">{desc}</p>
                                                                </div>
                                                                <ChevronRight size={17} className="text-slate-400" />
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                            </div>
                                        )}

                                        {active === "Notifications" && (
                                            <div className="main-card bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/10 rounded-2xl p-6">
                                                <h3 className="text-lg font-bold">Notification Preferences</h3>
                                                <p className="text-sm text-slate-400 mt-1 mb-6">
                                                    Choose which notifications you want to receive.
                                                </p>

                                                <div className="space-y-5">
                                                    {[
                                                        ["email", "Email Notifications", "Receive updates via email"],
                                                        ["sms", "SMS Notifications", "Get important SMS alerts"],
                                                        ["push", "Push Notifications", "Browser and app notifications"],
                                                        ["orders", "New Order Alerts", "Get notified about new orders"],
                                                        ["offers", "Offers & Promotions", "Receive promotional updates"],
                                                    ].map(([key, title, desc]) => (
                                                        <div key={key} className="flex items-center justify-between gap-4 py-3 border-b border-slate-100 dark:border-white/5">
                                                            <div>
                                                                <p className="font-semibold text-sm">{title}</p>
                                                                <p className="text-xs text-slate-400 mt-1">{desc}</p>
                                                            </div>

                                                            <button
                                                                role="switch"
                                                                aria-checked={notifications[key]}
                                                                onClick={() => toggle(key)}
                                                                className={`w-12 h-6 rounded-full p-1 transition-colors ${notifications[key] ? "bg-violet-600" : "bg-slate-300 dark:bg-slate-700"
                                                                    }`}
                                                            >
                                                                <span className={`block w-4 h-4 bg-white rounded-full transition-transform ${notifications[key] ? "translate-x-6" : "translate-x-0"
                                                                    }`} />
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {active !== "Account Settings" && active !== "Notifications" && (
                                            <div className="main-card bg-white dark:bg-[#111522] border border-slate-200 dark:border-white/10 rounded-2xl p-8">
                                                <div className="w-14 h-14 rounded-2xl bg-violet-500/10 text-violet-500 flex items-center justify-center mb-5">
                                                    <Settings size={28} />
                                                </div>
                                                <h3 className="text-xl font-bold">{active}</h3>
                                                <p className="text-sm text-slate-400 mt-2">
                                                    Manage your {active.toLowerCase()} preferences and information.
                                                </p>
                                                <div className="mt-6 p-5 rounded-xl bg-violet-50 dark:bg-violet-500/10">
                                                    <p className="text-sm text-violet-600 dark:text-violet-300 font-semibold">
                                                        Settings section selected
                                                    </p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                                                        Connect the relevant forms and backend APIs here.
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Footer */}
                                        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 mt-8 text-xs text-slate-400">
                                            <p>© 2026 MarketHub. All rights reserved.</p>
                                            <div className="flex gap-5">
                                                <button>Privacy Policy</button>
                                                <button>Terms & Conditions</button>
                                                <button className="text-red-500 flex items-center gap-1">
                                                    <LogOut size={14} /> Logout
                                                </button>
                                            </div>
                                        </div>

                                    </main>
                                </div>
                            </div>
                        </div>

                    </div> : ""}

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
                            <h1 className="text-5xl font-extrabold text-orange-600 text-shadow-white">UIS<span className=" text-3xl text-white">code</span><span className=" text-white text-2xl">help</span><span className=" bg-orange-600 w-[5px] h-[5px] "></span></h1>
                            <p className=" text-center">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt quia similique aut magnam quam perspiciatis minima adipisci. Harum exercitationem debitis commodi veritatis libero? Est, minima a maiores accusantium minus omnis.
                            </p>
                            <div className=" flex lg:gap-3 gap-2">
                                {/* Navbar Button */}
                                <button onClick={() => navigate("/web-app-CardStore")} className=" rounded-full border border-slate-700 bg-white/5 px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:border-blue-500 hover:bg-blue-500/10 md:block">
                                    Get Started
                                </button>
                                {/* Navbar Button */}
                                <button onClick={() => navigate("/get-started")} className=" rounded-full border border-slate-700 bg-blue-600 px-5 py-2.5 text-sm font-medium backdrop-blur-md transition hover:border-blue-500 hover:bg-blue-500/10 md:block">
                                    Demo video
                                </button>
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

