import { useState } from "react";
import AlbumCard from "../../molecules/AlbumCard";
import AlbumDetails from "../../molecules/AlbumDetails";
import BandHeader from "../../molecules/BandHeader";
import type { Band } from "@/types/band";

interface BandCatalogProps {
    band: Band;
}

export default function BandCatalog({ band }: BandCatalogProps) {
    const [selectedAlbumId, setSelectedAlbumId] = useState<string | null>(null);
    const selectedAlbum = band.albums.find((album) => album.id === selectedAlbumId) ?? null;
    const titleId = `band-${band.slug}-title`;

    const toggleAlbum = (albumId: string) => {
        setSelectedAlbumId((current) => (current === albumId ? null : albumId));
    };

    return (
        <section id={band.slug} aria-labelledby={titleId} className="scroll-mt-24 rounded-3xl border border-border bg-surface/60 p-5 sm:p-8">
            <BandHeader band={band} titleId={titleId} />

            <div className="mt-8">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Álbuns</h3>

                {band.albums.length === 0 ? (
                    <p className="mt-3 rounded-xl border border-dashed border-border p-5 text-sm text-muted">
                        Álbuns em breve.
                    </p>
                ) : (
                    <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                        {band.albums.map((album) => (
                            <li key={album.id}>
                                <AlbumCard album={album} selected={album.id === selectedAlbumId} onSelect={toggleAlbum} />
                            </li>
                        ))}
                    </ul>
                )}

                {selectedAlbum && (
                    <div className="mt-6">
                        <AlbumDetails album={selectedAlbum} bandName={band.name} onClose={() => setSelectedAlbumId(null)} />
                    </div>
                )}
            </div>
        </section>
    );
}
