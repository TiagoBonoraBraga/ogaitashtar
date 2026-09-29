import type { IconType } from "react-icons";
import { FaSpotify, FaYoutube } from "react-icons/fa";
import type { StreamingLink, StreamingPlatform } from "@/types/album";

interface StreamingLinksProps {
    links: StreamingLink[];
    className?: string;
}

const platformMeta: Record<StreamingPlatform, { label: string; Icon: IconType }> = {
    spotify: { label: "Ouvir no Spotify", Icon: FaSpotify },
    youtube: { label: "Assistir no YouTube", Icon: FaYoutube },
};

export default function StreamingLinks({ links, className = "" }: StreamingLinksProps) {
    const availableLinks = links.filter((link) => link.href.trim() !== "");
    if (availableLinks.length === 0) return null;

    return (
        <ul className={`flex flex-wrap items-center gap-2 ${className}`}>
            {availableLinks.map(({ platform, href }) => {
                const { label, Icon } = platformMeta[platform];
                return (
                    <li key={platform}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-surface-2 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40"
                        >
                            <Icon size={16} aria-hidden="true" />
                            {label}
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}
