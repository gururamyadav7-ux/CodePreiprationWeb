
import { useRef, useEffect, useState } from "react";
import {
    ChevronLeft,
    ChevronRight,
    ArrowUpRight,
    Star,
    MapPin
} from "lucide-react";

const businesses = [
    {
        id: 1,
        name: "Disney Solitaire",
        category: "Creative Agency",
        location: "New York, USA",
        rating: "4.9",
        image: "https://play-lh.googleusercontent.com/hGkhMVEzHvOG8J_QTVaZNbABiBk_eNYkwVIQmRjrfbSJn2JFVCxhe0FvD0HQoiUDcxU=w526-h296",
        tag: "Featured"
    },
    {
        id: 2,
        name: "Urban Coffee House",
        category: "Restaurant & Cafe",
        location: "London, UK",
        rating: "4.8",
        image: "https://s3-figma-hubfile-images-production.figma.com/hub/file/carousel/img/ffdf6d00490abe78a92be1707c12ced813dd4d61",
        tag: "Popular"
    },
    {
        id: 3,
        name: "Vertex Architecture",
        category: "Architecture",
        location: "Dubai, UAE",
        rating: "5.0",
        image: "https://designspartans.com/wp-content/uploads/2025/05/Ecommerce-Website-Design-for-Tech-Products.webp",
        tag: "Top Rated"
    },
    {
        id: 4,
        name: "Luxury Stay Resort",
        category: "Hospitality",
        location: "Bali, Indonesia",
        rating: "4.9",
        image: "https://cdn.dribbble.com/userupload/34521108/file/original-ea51450d010e4f46319cbb1148266388.jpg?resize=1600x1200",
        tag: "Premium"
    },
    {
        id: 5,
        name: "Digital Growth Co.",
        category: "Marketing Agency",
        location: "Singapore",
        rating: "4.7",
        image: "https://res.cloudinary.com/upwork-cloud/image/upload/c_scale,w_400/v1755587722/catalog/1951533230349849392/wvtcjnfsjfbhnsmhy9hl.jpg",
        tag: "Trending"
    }
];

export default function BusinessShowcase() {
    const sliderRef = useRef(null);
    const timerRef = useRef(null);
    const [paused, setPaused] = useState(false);

    const gap = 24;

    const slide = (direction) => {
        const slider = sliderRef.current;
        if (!slider) return;

        const card = slider.querySelector(".business-card");
        if (!card) return;

        const distance = card.getBoundingClientRect().width + gap;

        const maxScroll = slider.scrollWidth - slider.clientWidth;

        if (direction > 0 && slider.scrollLeft >= maxScroll - 5) {
            slider.scrollTo({ left: 0, behavior: "smooth" });
        } else if (direction < 0 && slider.scrollLeft <= 5) {
            slider.scrollTo({ left: maxScroll, behavior: "smooth" });
        } else {
            slider.scrollBy({
                left: direction * distance,
                behavior: "smooth"
            });
        }
    };

    useEffect(() => {
        if (paused) return;

        timerRef.current = setInterval(() => {
            slide(1);
        }, 3000);

        return () => clearInterval(timerRef.current);
    }, [paused]);

    return (
        <section className="hidden sm:block px-5 py-20 text-white md:px-12">
            {/* Header */}
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

                <div>
                    <h2 className="text-4xl font-bold md:text-5xl">
                        Explore Project
                        <span className="block bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
                            businesses.
                        </span>
                    </h2>

                    <p className="mt-4 text-slate-400">
                        Discover exceptional brands and businesses.
                    </p>
                </div>

                {/* Arrows */}
                <div className="flex gap-3">
                    <button
                        onClick={() => slide(-1)}
                        className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-orange-600"
                        aria-label="Previous"
                    >
                        <ChevronLeft />
                    </button>

                    <button
                        onClick={() => slide(1)}
                        className="rounded-full border border-white/10 bg-white/5 p-3 transition hover:bg-orange-600"
                        aria-label="Next"
                    >
                        <ChevronRight />
                    </button>
                </div>
            </div>

            {/* Slider */}
            <div
                ref={sliderRef}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onTouchStart={() => setPaused(true)}
                onTouchEnd={() => setPaused(false)}
                className="flex gap-6 overflow-x-auto scroll-smooth pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                {businesses.map((business) => (
                    <div
                        key={business.id}
                        className="business-card w-[85%] flex-none overflow-hidden rounded-3xl border border-white/10 bg-[#111827] transition duration-500 hover:-translate-y-2 hover:border-violet-400/40 sm:w-[48%] lg:w-[31.5%]"
                    >

                        <div className="group relative h-64 overflow-hidden">
                            <img
                                src={business.image}
                                alt={business.name}
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                            <span className="absolute left-5 top-5 rounded-full bg-violet-600 px-3 py-1.5 text-xs font-semibold">
                                {business.tag}
                            </span>

                            <button
                                className="absolute bottom-5 right-5 rounded-full border border-white/30 bg-white/20 p-3 backdrop-blur-lg transition hover:bg-orange-600"
                                aria-label={`Explore ${business.name}`}
                            >
                                <ArrowUpRight />
                            </button>
                        </div>

                        <div className="p-6">
                            <p className="mb-2 text-xs uppercase tracking-widest text-violet-400">
                                {business.category}
                            </p>

                            <h3 className="text-xl font-bold">
                                {business.name}
                            </h3>

                            <div className="mt-3 flex items-center gap-2 text-sm text-slate-400">
                                <MapPin size={15} />
                                {business.location}
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                                <span className="flex items-center gap-2">
                                    <Star size={17} className="fill-yellow-400 text-yellow-400" />
                                    {business.rating}
                                </span>

                                <span className="text-sm cursor-pointer text-violet-300">
                                    Explore <ArrowUpRight className="inline" size={16} />
                                </span>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

        </section>
    );
}
