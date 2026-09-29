import type { IconType } from "react-icons";
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import type { ContactInfoData } from "@/types/contact";

interface ContactInfoProps {
    contact: ContactInfoData;
}

interface InfoItem {
    label: string;
    value: string;
    href?: string;
    Icon: IconType;
}

export default function ContactInfo({ contact }: ContactInfoProps) {
    const items: InfoItem[] = [
        { label: "Telefone", value: contact.phoneDisplay, href: `tel:+${contact.whatsappNumber}`, Icon: FaPhoneAlt },
        { label: "E-mail", value: contact.email, href: `mailto:${contact.email}`, Icon: FaEnvelope },
        { label: "Onde estou", value: contact.location, Icon: FaMapMarkerAlt },
    ];

    return (
        <ul className="flex flex-col gap-3">
            {items.map(({ label, value, href, Icon }) => {
                const content = (
                    <>
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                            <Icon size={16} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted">{label}</span>
                            <span className="mt-0.5 block break-all font-medium text-foreground">{value}</span>
                        </span>
                    </>
                );
                const itemClassName = "flex items-center gap-4 rounded-2xl border border-border bg-surface p-4";
                return (
                    <li key={label}>
                        {href ? (
                            <a href={href} className={`${itemClassName} transition-colors hover:border-primary focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40`}>
                                {content}
                            </a>
                        ) : (
                            <div className={itemClassName}>{content}</div>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}
