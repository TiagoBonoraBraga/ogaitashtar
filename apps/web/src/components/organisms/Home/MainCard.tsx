import Card from "../../molecules/Card";
import { cards, homeCardsSection } from "@/mocks/Cards";

export default function MainCard() {
    return (
        <section id="home-cards" aria-labelledby="home-cards-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 md:px-8 md:py-24">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">{homeCardsSection.eyebrow}</p>
            <h2 id="home-cards-title" className="mt-3 font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {homeCardsSection.title}
            </h2>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((card) => (
                    <li key={card.link}>
                        <Card card={card} />
                    </li>
                ))}
            </ul>
        </section>
    );
}
