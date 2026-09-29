import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { IoClose, IoMenu } from "react-icons/io5";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import ThemeToggle from "@/components/atoms/ThemeToggle";

interface NavLink {
    href: string;
    label: string;
    external?: boolean;
}

const navLinks: NavLink[] = [
    { href: "/", label: "Home" },
    { href: "/productions", label: "Discografia" },
    { href: "/gallery", label: "Fotos" },
    { href: "https://tiagodev.cia.tv/", label: "Tiago Dev", external: true },
];

const socialLinks = [
    { href: "https://www.instagram.com/ogait_ashtar/", label: "Instagram", Icon: FaInstagram },
    { href: "https://www.facebook.com/tulljet/", label: "Facebook", Icon: FaFacebookF },
    { href: "https://www.linkedin.com/in/tiagocode/", label: "LinkedIn", Icon: FaLinkedinIn },
    { href: "https://github.com/TiagoBonoraBraga", label: "GitHub", Icon: FaGithub },
];

const contactButtonClassName =
    "rounded-full bg-primary font-semibold text-primary-foreground transition-colors hover:bg-primary-hover focus-visible:outline-hidden focus-visible:ring-4 focus-visible:ring-primary/40";

const desktopLinkClassName = "rounded-full px-4 py-2 text-sm font-medium transition-colors";
const desktopLinkActiveClassName = "bg-primary/15 text-primary";
const desktopLinkIdleClassName = "text-muted hover:bg-surface-2 hover:text-foreground";

const mobileLinkClassName = "rounded-2xl px-4 py-3 font-heading text-2xl font-semibold transition-colors";
const mobileLinkActiveClassName = "bg-primary/15 text-primary";
const mobileLinkIdleClassName = "text-foreground hover:bg-surface-2";

export default function Header() {
    const router = useRouter();
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const isActive = (link: NavLink) => !link.external && router.pathname === link.href;
    const closeMenu = () => setOpen(false);

    // sombra mais forte depois que a página rola
    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // fecha o painel mobile ao trocar de rota
    useEffect(() => {
        const handleRouteChange = () => setOpen(false);
        router.events.on("routeChangeStart", handleRouteChange);
        return () => router.events.off("routeChangeStart", handleRouteChange);
    }, [router.events]);

    // com o painel aberto: trava o scroll da página e fecha com ESC
    useEffect(() => {
        if (!open) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [open]);

    const externalProps = (link: NavLink) =>
        link.external ? { target: "_blank", rel: "noopener noreferrer" } : {};

    return (
        <>
            <header className="fixed inset-x-0 top-4 z-50 px-4">
                <div
                    className={`mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 rounded-full border border-border/70 bg-surface/80 py-2 pr-2 pl-4 shadow-black/10 backdrop-blur-md transition-shadow duration-300 ${
                        scrolled ? "shadow-xl" : "shadow-md"
                    }`}
                >
                    <Link href="/" className="flex shrink-0 items-center gap-2 font-heading text-base font-semibold text-foreground">
                        <Image
                            src="/miracao.jpg"
                            alt=""
                            width={28}
                            height={28}
                            className="h-7 w-7 rounded-full object-cover ring-1 ring-border"
                        />
                        <span>Ogait Ashtar</span>
                    </Link>

                    <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                {...externalProps(link)}
                                aria-current={isActive(link) ? "page" : undefined}
                                className={`${desktopLinkClassName} ${
                                    isActive(link) ? desktopLinkActiveClassName : desktopLinkIdleClassName
                                }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <Link href="/contact" className={`hidden px-4 py-2 text-sm md:inline-flex ${contactButtonClassName}`}>
                            Contato
                        </Link>
                        <button
                            type="button"
                            onClick={() => setOpen((value) => !value)}
                            aria-expanded={open}
                            aria-controls="mobile-menu"
                            aria-label={open ? "Fechar menu" : "Abrir menu"}
                            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface-2 md:hidden"
                        >
                            {open ? <IoClose size={24} /> : <IoMenu size={24} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* overlay do painel mobile */}
            <div
                onClick={closeMenu}
                aria-hidden="true"
                className={`fixed inset-0 z-30 bg-black/50 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
                    open ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
            />

            {/* painel mobile: desliza da direita */}
            <aside
                id="mobile-menu"
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                className={`fixed inset-y-0 right-0 z-40 flex w-[85%] max-w-sm flex-col border-l border-border bg-surface px-6 pb-8 pt-24 shadow-2xl transition-[transform,visibility] duration-300 ease-out motion-reduce:transition-none md:hidden ${
                    open ? "visible translate-x-0" : "invisible translate-x-full"
                }`}
            >
                <nav aria-label="Navegação principal (mobile)" className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            {...externalProps(link)}
                            onClick={closeMenu}
                            aria-current={isActive(link) ? "page" : undefined}
                            className={`${mobileLinkClassName} ${
                                isActive(link) ? mobileLinkActiveClassName : mobileLinkIdleClassName
                            }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <Link href="/contact" onClick={closeMenu} className={`mt-6 px-5 py-3 text-center ${contactButtonClassName}`}>
                    Contato
                </Link>

                <div className="mt-auto flex items-center gap-2">
                    {socialLinks.map(({ href, label, Icon }) => (
                        <a
                            key={href}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={label}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                        >
                            <Icon size={18} />
                        </a>
                    ))}
                </div>
            </aside>
        </>
    );
}
