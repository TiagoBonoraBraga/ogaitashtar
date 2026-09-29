import { FaTimes } from "react-icons/fa";
import CustomIframe from "../atoms/CustomIframe";
import StreamingLinks from "./StreamingLinks";
import Tracklist from "./Tracklist";
import type { BandAlbum } from "@/types/band";

interface AlbumDetailsProps {
    album: BandAlbum;
    bandName: string;
    onClose: () => void;
}

export default function AlbumDetails({ album, bandName, onClose }: AlbumDetailsProps) {
    return (
        <div className="rounded-2xl border border-border bg-surface p-5 shadow-xl shadow-black/10 sm:p-7">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                        {bandName} · {album.year}
                    </p>
                    <h3 className="mt-1 font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{album.title}</h3>
                </div>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Fechar detalhes do álbum"
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40"
                >
                    <FaTimes size={14} aria-hidden="true" />
                </button>
            </div>

            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{album.description}</p>

            <div className="mt-6 grid gap-8 lg:grid-cols-5">
                <div className="lg:col-span-2">
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Faixas</h4>
                    <Tracklist tracks={album.tracks} />
                </div>

                <div className="flex flex-col gap-5 lg:col-span-3">
                    {album.embeds.map((embed) => (
                        <figure key={embed.url}>
                            <div className="aspect-video w-full overflow-hidden rounded-xl bg-surface-2">
                                <CustomIframe
                                    src={embed.url}
                                    title={`${album.title} - ${embed.label}`}
                                    className="h-full w-full"
                                    loading="lazy"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                />
                            </div>
                            <figcaption className="mt-2 text-sm text-muted">{embed.label}</figcaption>
                        </figure>
                    ))}

                    {album.spotify && (
                        <StreamingLinks links={[{ platform: "spotify", href: album.spotify }]} />
                    )}

                    {album.embeds.length === 0 && !album.spotify && (
                        <p className="rounded-xl border border-dashed border-border p-4 text-sm text-muted">
                            Players e links de streaming deste álbum em breve.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
