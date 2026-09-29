import Image from "next/image";
import type { GalleryPhoto, PhotoAspect } from "@/types/gallery";

interface PhotoTileProps {
    photo: GalleryPhoto;
    categoryLabel: string;
    onOpen: () => void;
}

const aspectClassName: Record<PhotoAspect, string> = {
    landscape: "aspect-[3/2]",
    portrait: "aspect-[4/5]",
    square: "aspect-square",
};

export default function PhotoTile({ photo, categoryLabel, onOpen }: PhotoTileProps) {
    return (
        <button
            type="button"
            onClick={onOpen}
            aria-label={`Abrir foto: ${photo.caption}`}
            className={`group relative block w-full cursor-pointer overflow-hidden rounded-2xl bg-surface-2 text-left focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40 ${aspectClassName[photo.aspect ?? "landscape"]}`}
        >
            <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
            {/* legenda: sobe no hover ou foco */}
            <span className="absolute inset-x-0 bottom-0 flex translate-y-2 flex-col gap-0.5 bg-linear-to-t from-black/80 via-black/40 to-transparent p-4 pt-10 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">{categoryLabel}</span>
                <span className="font-heading text-sm font-semibold">{photo.caption}</span>
            </span>
        </button>
    );
}
