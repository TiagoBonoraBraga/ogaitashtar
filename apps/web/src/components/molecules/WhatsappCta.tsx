import { FaWhatsapp } from "react-icons/fa";
import { buildWhatsappUrl } from "@/utils/whatsapp";

interface WhatsappCtaProps {
    title: string;
    text: string;
    label: string;
    number: string;
    message: string;
}

export default function WhatsappCta({ title, text, label, number, message }: WhatsappCtaProps) {
    return (
        <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-whatsapp/10 p-6 ring-1 ring-whatsapp/30 sm:p-8">
            <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-whatsapp text-white">
                    <FaWhatsapp size={26} aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-heading text-2xl font-bold tracking-tight text-foreground">{title}</h2>
                <p className="mt-2 text-base leading-relaxed text-muted">{text}</p>
            </div>
            <a
                href={buildWhatsappUrl(number, message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-whatsapp px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-whatsapp/30 transition-transform hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-whatsapp/40 motion-reduce:transition-none"
            >
                <FaWhatsapp size={20} aria-hidden="true" />
                {label}
            </a>
        </div>
    );
}
