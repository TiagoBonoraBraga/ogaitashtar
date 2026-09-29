import Image from "next/image";
import type { BandAlbum } from "@/types/band";

interface AlbumCardProps {
    album: BandAlbum;
    selected: boolean;
    onSelect: (albumId: string) => void;
}

export default function AlbumCard({ album, selected, onSelect }: AlbumCardProps) {
    return (
        <button
            type="button"
            onClick={() => onSelect(album.id)}
            aria-pressed={selected}
            data-album-id={album.id}
            className="group flex w-full cursor-pointer flex-col rounded-2xl p-3 text-left transition-colors hover:bg-surface-2 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40"
        >
            <span
                className={`relative block aspect-square w-full overflow-hidden rounded-xl bg-surface-2 shadow-lg shadow-black/20 transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none ${
                    selected ? "ring-2 ring-primary ring-offset-2 ring-offset-surface" : ""
                }`}
            >
                <Image src={album.cover.src} alt={album.cover.alt} fill sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw" className="object-cover" />
            </span>
            <span className="mt-3 block truncate font-heading text-base font-semibold text-foreground">{album.title}</span>
            <span className="mt-0.5 block text-sm text-muted">{album.year}</span>
        </button>
    );
}
