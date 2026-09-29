import Image from "next/image";
import { useEffect, useState } from "react";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import type { ImageItem } from "@/types/media";

interface ImageSliderProps {
    slides: ImageItem[];
    /** intervalo do autoplay em ms; o autoplay pausa com o mouse ou foco sobre o slider */
    intervalMs?: number;
    className?: string;
}

const arrowClassName =
    "absolute top-1/2 z-10 -translate-y-1/2 cursor-pointer rounded-full bg-black/40 p-2 text-white opacity-0 backdrop-blur-sm transition-opacity hover:bg-black/60 focus-visible:opacity-100 group-hover:opacity-100 motion-reduce:transition-none";

export default function ImageSlider({ slides, intervalMs = 5000, className = "" }: ImageSliderProps) {
    const [current, setCurrent] = useState(0);
    const [paused, setPaused] = useState(false);
    const count = slides.length;

    const goTo = (index: number) => setCurrent(((index % count) + count) % count);
    const prev = () => goTo(current - 1);
    const next = () => goTo(current + 1);

    // autoplay: reinicia sempre que o slide muda; pausa com hover/foco
    useEffect(() => {
        if (paused || count < 2) return;
        const timer = setTimeout(() => setCurrent((index) => (index + 1) % count), intervalMs);
        return () => clearTimeout(timer);
    }, [current, paused, count, intervalMs]);

    if (count === 0) return null;

    return (
        <div
            role="region"
            aria-roledescription="carrossel"
            aria-label="Fotos em destaque"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            className={`group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-surface-2 shadow-lg shadow-black/10 ${className}`}
        >
            {slides.map((slide, index) => (
                <div
                    key={slide.src}
                    aria-hidden={index !== current}
                    className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${
                        index === current ? "opacity-100" : "opacity-0"
                    }`}
                >
                    <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(min-width: 768px) 60vw, 100vw"
                        priority={index === 0}
                        className="object-cover"
                    />
                </div>
            ))}

            {count > 1 && (
                <>
                    <button type="button" onClick={prev} aria-label="Slide anterior" className={`${arrowClassName} left-3`}>
                        <BsChevronCompactLeft size={28} />
                    </button>
                    <button type="button" onClick={next} aria-label="Próximo slide" className={`${arrowClassName} right-3`}>
                        <BsChevronCompactRight size={28} />
                    </button>

                    <div className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-2">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.src}
                                type="button"
                                onClick={() => goTo(index)}
                                aria-label={`Ir para o slide ${index + 1}`}
                                aria-current={index === current ? "true" : undefined}
                                className={`h-2 cursor-pointer rounded-full transition-all motion-reduce:transition-none ${
                                    index === current ? "w-6 bg-primary" : "w-2 bg-white/60 hover:bg-white"
                                }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
