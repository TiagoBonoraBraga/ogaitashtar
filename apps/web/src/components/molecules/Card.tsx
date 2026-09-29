import Link from "next/link";
import type { IconType } from "react-icons";
import { FaArrowRight, FaCamera, FaCompactDisc, FaEnvelope } from "react-icons/fa";
import CustomTitle from "../atoms/CustomTitle";
import type { HomeCard, HomeCardIcon } from "@/types/card";

interface CardProps {
    card: HomeCard;
}

const icons: Record<HomeCardIcon, IconType> = {
    disc: FaCompactDisc,
    camera: FaCamera,
    mail: FaEnvelope,
};

export default function Card({ card }: CardProps) {
    const Icon = icons[card.icon];

    return (
        <Link
            href={card.link}
            className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-black/10 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7"
        >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon size={22} aria-hidden="true" />
            </span>

            <div className="mt-5">
                <CustomTitle title={card.title} />
            </div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{card.description}</p>

            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                {card.linkLabel ?? "Saiba mais"}
                <FaArrowRight size={12} aria-hidden="true" className="transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
            </span>
        </Link>
    );
}
