import Image from "next/image";
import CustomButtom from "../../atoms/CustomButtom";
import CustomTag from "../../atoms/CustomTag";
import StreamingLinks from "../../molecules/StreamingLinks";
import { soloAlbum } from "@/mocks/SoloAlbum";

export default function MainSoloBanner() {
    const { eyebrow, title, artist, description, tags, cover, detailsHref, streaming } = soloAlbum;

    return (
        <section aria-labelledby="solo-album-title" className="relative isolate overflow-hidden bg-background">
            {/* arte do álbum em tela cheia, fundindo com a cor de fundo do tema */}
            <div className="absolute inset-0 -z-10" aria-hidden="true">
                <Image
                    src={cover.src}
                    alt=""
                    fill
                    sizes="100vw"
                    className="object-cover object-[35%_50%]"
                />
                {/* só no modo escuro: degradê para a cor de fundo (desktop: horizontal, mobile: vertical). No claro a arte fica inteira. */}
                <div className="absolute inset-0 hidden bg-linear-to-r from-background/0 via-background/50 to-background/90 dark:md:block" />
                <div className="absolute inset-0 hidden bg-linear-to-t from-background via-background/70 to-background/10 dark:max-md:block" />
            </div>

            <div className="mx-auto flex min-h-[680px] max-w-7xl items-end px-4 pt-40 pb-12 md:min-h-[640px] md:items-center md:justify-end md:px-8 md:py-24">
                {/* painel translúcido: garante contraste do texto sobre a arte nos dois temas */}
                <div className="max-w-xl rounded-2xl border border-border/60 bg-background/85 p-6 shadow-2xl shadow-black/20 backdrop-blur-md sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
                    <h2
                        id="solo-album-title"
                        className="mt-3 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
                    >
                        {title}
                    </h2>
                    <p className="mt-2 text-lg font-medium text-muted">{artist}</p>

                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Estilos">
                        {tags.map((tag) => (
                            <li key={tag}>
                                <CustomTag label={tag} />
                            </li>
                        ))}
                    </ul>

                    <p className="mt-5 max-w-prose text-base leading-relaxed text-foreground sm:text-lg">{description}</p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <CustomButtom link={detailsHref} label="Conhecer o álbum" />
                        <StreamingLinks links={streaming} />
                    </div>
                </div>
            </div>
        </section>
    );
}
