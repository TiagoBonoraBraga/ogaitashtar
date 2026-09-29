import Image from "next/image";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaSpotify, FaYoutube } from "react-icons/fa";
import CustomTag from "../atoms/CustomTag";
import type { Band, BandLinks } from "@/types/band";

interface BandHeaderProps {
    band: Band;
    /** id do título, para aria-labelledby na seção */
    titleId: string;
}

const linkMeta: { key: keyof BandLinks; label: string; Icon: IconType }[] = [
    { key: "instagram", label: "Instagram", Icon: FaInstagram },
    { key: "facebook", label: "Facebook", Icon: FaFacebookF },
    { key: "youtube", label: "YouTube", Icon: FaYoutube },
    { key: "spotify", label: "Spotify", Icon: FaSpotify },
];

export default function BandHeader({ band, titleId }: BandHeaderProps) {
    const socialLinks = linkMeta.filter(({ key }) => band.links[key]);

    return (
        <header className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            {/* os logos são arte escura sobre branco: o quadro branco funciona nos dois temas */}
            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white p-3 shadow-lg shadow-black/20 ring-1 ring-border">
                <Image src={band.logo.src} alt={band.logo.alt} fill sizes="112px" className="object-contain p-3" />
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <h2 id={titleId} className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        {band.name}
                    </h2>
                    {band.genres.length > 0 && (
                        <ul className="flex flex-wrap gap-2" aria-label="Gêneros">
                            {band.genres.map((genre) => (
                                <li key={genre}>
                                    <CustomTag label={genre} />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">{band.description}</p>

                {band.lineup.length > 0 && (
                    <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        {band.lineup.map((musician) => (
                            <div key={`${musician.role}-${musician.name}`} className="flex flex-col">
                                <dt className="text-xs uppercase tracking-wider text-muted">{musician.role}</dt>
                                <dd className="font-medium text-foreground">{musician.name}</dd>
                            </div>
                        ))}
                    </dl>
                )}

                {socialLinks.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Redes da banda ${band.name}`}>
                        {socialLinks.map(({ key, label, Icon }) => (
                            <li key={key}>
                                <a
                                    href={band.links[key]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${band.name} no ${label}`}
                                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-primary hover:text-primary focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40"
                                >
                                    <Icon size={16} aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </header>
    );
}
