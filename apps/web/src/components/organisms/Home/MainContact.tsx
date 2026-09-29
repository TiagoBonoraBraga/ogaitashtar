import Image from "next/image";
import ContactInfo from "../../molecules/ContactInfo";
import WhatsappCta from "../../molecules/WhatsappCta";
import { contact, contactSection } from "@/mocks/Contact";

export default function MainContact() {
    return (
        <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="grid overflow-hidden rounded-3xl border border-border bg-surface shadow-xl shadow-black/10 md:grid-cols-5">
                {/* foto: em cima no mobile, coluna da esquerda no desktop */}
                <div className="relative min-h-[300px] sm:min-h-[360px] md:col-span-2 md:min-h-[560px]">
                    <Image
                        src={contactSection.photo.src}
                        alt={contactSection.photo.alt}
                        fill
                        sizes="(min-width: 768px) 40vw, 100vw"
                        priority
                        className="object-cover object-[50%_15%]"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-surface via-surface/20 to-transparent md:hidden" />
                </div>

                <div className="flex min-w-0 flex-col gap-5 p-5 sm:p-8 md:col-span-3 lg:p-10">
                    <WhatsappCta
                        title={contactSection.ctaTitle}
                        text={contactSection.ctaText}
                        label={contactSection.ctaLabel}
                        number={contact.whatsappNumber}
                        message={contact.whatsappMessage}
                    />
                    <ContactInfo contact={contact} />
                </div>
            </div>
        </div>
    );
}
