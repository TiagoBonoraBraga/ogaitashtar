import HeroIntro from "../../molecules/HeroIntro";
import ImageSlider from "../../molecules/ImageSlider";
import ImageGrid from "../../molecules/ImageGrid";
import { heroGallery, heroIntro, heroSlides } from "@/mocks/Hero";

export default function MainHero() {
    return (
        <section className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-14">
            <div className="grid items-center gap-8 md:grid-cols-5 md:gap-12">
                <div className="md:col-span-2">
                    <HeroIntro content={heroIntro} />
                </div>
                <div className="md:col-span-3">
                    <ImageSlider slides={heroSlides} />
                </div>
            </div>
            <ImageGrid images={heroGallery} className="mt-8 md:mt-12" />
        </section>
    );
}
