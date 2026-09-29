import Image from "next/image";
import { useEffect, useRef } from "react";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import { FaTimes } from "react-icons/fa";
import type { GalleryPhoto } from "@/types/gallery";

interface LightboxProps {
    photos: GalleryPhoto[];
    index: number;
    categoryLabel: string;
    onClose: () => void;
    onNavigate: (index: number) => void;
}

const controlClassName =
    "inline-flex cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-white/40";

export default function Lightbox({ photos, index, categoryLabel, onClose, onNavigate }: LightboxProps) {
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const count = photos.length;
    const photo = photos[index];

    const goPrev = () => onNavigate((index - 1 + count) % count);
    const goNext = () => onNavigate((index + 1) % count);

    // teclado (ESC, setas), foco inicial e trava do scroll
    useEffect(() => {
        closeButtonRef.current?.focus();
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
            if (event.key === "ArrowLeft") onNavigate((index - 1 + count) % count);
            if (event.key === "ArrowRight") onNavigate((index + 1) % count);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [index, count, onClose, onNavigate]);

    if (!photo) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`Foto ${index + 1} de ${count}: ${photo.caption}`}
            onClick={onClose}
            className="fixed inset-0 z-[60] flex flex-col bg-black/90 backdrop-blur-sm"
        >
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
                <p className="text-sm text-white/70">
                    <span className="font-semibold text-white">{index + 1}</span> / {count}
                </p>
                <button ref={closeButtonRef} type="button" onClick={onClose} aria-label="Fechar" className={`${controlClassName} h-10 w-10`}>
                    <FaTimes size={16} aria-hidden="true" />
                </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-14 sm:px-20" onClick={(event) => event.stopPropagation()}>
                {count > 1 && (
                    <button type="button" onClick={goPrev} aria-label="Foto anterior" className={`${controlClassName} absolute left-3 top-1/2 h-12 w-12 -translate-y-1/2 sm:left-6`}>
                        <BsChevronCompactLeft size={28} aria-hidden="true" />
                    </button>
                )}

                <figure className="flex h-full w-full max-w-6xl flex-col items-center justify-center gap-3">
                    <div className="relative min-h-0 w-full flex-1">
                        <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="90vw" priority className="object-contain" />
                    </div>
                    <figcaption className="pb-6 text-center">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">{categoryLabel}</p>
                        <p className="mt-1 font-heading text-base font-semibold text-white sm:text-lg">{photo.caption}</p>
                    </figcaption>
                </figure>

                {count > 1 && (
                    <button type="button" onClick={goNext} aria-label="Próxima foto" className={`${controlClassName} absolute right-3 top-1/2 h-12 w-12 -translate-y-1/2 sm:right-6`}>
                        <BsChevronCompactRight size={28} aria-hidden="true" />
                    </button>
                )}
            </div>
        </div>
    );
}
