
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
    UserRound, Store, Wallet, Bell, ShieldCheck,
    Package, MessageCircle, Globe, Headphones,
    Settings, LogOut, ChevronRight,
    Moon, Sun, Camera, Lock,
    Smartphone, Eye,
} from "lucide-react";

import { IoMenu } from "react-icons/io5";
import { HiMiniXMark } from "react-icons/hi2";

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

export default function SettingsPage() {
    const [active, setActive] = useState("Account Settings");
    const [dark, setDark] = useState(false);
    const bgColor = dark ? "bg-[#f5f6fa] text-black" : "bg-[#090b14] text-white";
    const [mobileOpen, setMobileOpen] = useState(false);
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
    return (
        <div
            ref={pageRef}
            className={`w-full h-auto ${bgColor} text-slate-900 dark:text-white transition-colors duration-300`}
        >
            <div className="min-h-screen text-slate-900 dark:text-white transition-colors duration-300">
                <div className="flex bg-[#090b14] lg:hidden items-center justify-between p-4 md:p-6 lg:p-8 border-b border-slate-200 dark:border-white/10">
                    <h4 className=" font-bold">Settings <span className="text-violet-500">.</span></h4>

                    <div>
                        <i className="cursor-pointer text-white"
                            onClick={() => setMobileOpen(!mobileOpen)}
                        >
                            {mobileOpen ? <HiMiniXMark size={24} /> : <IoMenu size={24} />}
                        </i>
                    </div>
                </div>

                <div className="max-w-[1600px] mx-auto flex min-h-screen">

                    {/* Sidebar */}
                    <aside
                        className={`fixed lg:sticky top-0 left-0 z-40 w-[280px] h-screen bg-white dark:bg-[#10131f] border-r border-slate-200 dark:border-white/10 p-5 flex flex-col transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
                    >

                        <div className="flex items-center gap-3 mb-10 px-2">
                            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
                                <Store className="text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-extrabold">UIS<span className="text-violet-500">codehelp</span></h1>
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
                                        className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm transition-all ${selected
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
                                <h2 className={`text-3xl ${dark ? "text-black" : "text-white"} font-extrabold`}>{active}</h2>
                                <p className="text-sm text-slate-400 mt-2">
                                    Manage your marketplace account and preferences.
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setDark(!dark)}
                                    className={`w-11 h-11 rounded-xl border border-slate-200 ${dark ? "bg-[#090b14] text-white" : "bg-[#f5f6fa] text-black"} flex items-center justify-center hover:scale-105 transition`}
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
                                <button className="cursor-pointer">Privacy Policy</button>
                                <button className="cursor-pointer">Terms & Conditions</button>
                                <button className="cursor-pointer text-red-500 flex items-center gap-1">
                                    <LogOut size={14} /> Logout
                                </button>
                            </div>
                        </div>

                    </main>
                </div>
            </div>
        </div>
    );
}
