import CustomButtom from "../atoms/CustomButtom";
import CustomH1 from "../atoms/CustomH1";
import type { HeroIntroContent } from "@/types/hero";

interface HeroIntroProps {
    content: HeroIntroContent;
}

export default function HeroIntro({ content }: HeroIntroProps) {
    return (
        <div className="flex flex-col items-start gap-5 max-md:items-center max-md:text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{content.eyebrow}</p>
            <CustomH1 title={content.title} />
            <p className="max-w-prose text-lg leading-relaxed text-muted">{content.description}</p>
            <div className="flex flex-wrap gap-3 max-md:justify-center">
                <CustomButtom link={content.primaryCta.href} label={content.primaryCta.label} />
                <CustomButtom link={content.secondaryCta.href} label={content.secondaryCta.label} variant="secondary" />
            </div>
        </div>
    );
}
