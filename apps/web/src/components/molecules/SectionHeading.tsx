interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
    /** id do título, para aria-labelledby na seção */
    id?: string;
    /** nível do título: h1 em cabeçalhos de página, h2 em seções */
    as?: "h1" | "h2";
}

export default function SectionHeading({ eyebrow, title, description, id, as: Heading = "h2" }: SectionHeadingProps) {
    return (
        <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
            <Heading id={id} className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {title}
            </Heading>
            {description && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
        </div>
    );
}
