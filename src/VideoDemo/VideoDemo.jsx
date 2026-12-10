
import { useState } from "react";
import { Play, X, } from "lucide-react";

export default function DemoVideo() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="relative h-screen overflow-hidden bg-black py-5 px-2 text-white">
            {/* Background glow */}
            <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />

            <div className="relative mx-auto max-w-6xl">
                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                        See what makes us
                        <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                            different.
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-7 text-[12px] text-slate-400 md:text-[14px]">
                        Explore the experience, discover powerful features,
                        and see how effortlessly everything comes together.
                    </p>
                </div>

                {/* Video preview */}
                <div className="group relative mx-auto max-w-3xl">
                    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#111827]">
                        <div className="relative aspect-video">
                            <img
                                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600"
                                alt="Product dashboard preview"
                                className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-[#080B16]/80 via-transparent to-black/10" />

                            <button
                                onClick={() => setIsOpen(true)}
                                className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-white/20 text-white shadow-2xl backdrop-blur-xl transition duration-300 hover:scale-110 hover:bg-orange-600"
                                aria-label="Play demo video"
                            >
                                <Play size={30} fill="currentColor" />
                            </button>

                            <div className="absolute bottom-6 left-6">
                                <p className="text-sm font-medium text-violet-300">
                                    WATCH THE DEMO
                                </p>
                                <h3 className="mt-1 text-xl font-semibold md:text-2xl">
                                    Everything you need, in one place.
                                </h3>
                            </div>

                            <div className="absolute bottom-6 right-6 rounded-lg border border-white/20 bg-black/30 px-3 py-1.5 text-xs backdrop-blur-md">
                                02:45 MIN
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-10 flex flex-wrap justify-center gap-8 text-sm text-slate-400">
                    <span>✦ Easy to use</span>
                    <span>✦ Powerful features</span>
                    <span>✦ Built for productivity</span>
                </div>
            </div>

            {/* Video modal */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md"
                    onClick={() => setIsOpen(false)}
                >
                    <div
                        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white transition hover:bg-violet-600"
                            aria-label="Close video"
                        >
                            <X size={22} />
                        </button>

                        <video
                            className="aspect-video w-full"
                            controls
                            autoPlay
                            playsInline
                            src="https://www.w3schools.com/html/mov_bbb.mp4"
                        />
                    </div>
                </div>
            )}
        </section>
    );
}
