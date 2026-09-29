import { FaWhatsapp } from "react-icons/fa";
import { contact } from "@/mocks/Contact";
import { buildWhatsappUrl } from "@/utils/whatsapp";

export default function Whatsapp() {
    return (
        <a
            href={buildWhatsappUrl(contact.whatsappNumber, contact.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chamar no WhatsApp"
            className="fixed bottom-5 right-5 z-20 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/30 transition-transform hover:scale-105 focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-whatsapp/40 motion-reduce:transition-none"
        >
            <FaWhatsapp size={30} aria-hidden="true" />
        </a>
    );
}
