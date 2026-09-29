import Layout from '@/components/templates/Layout';
import Head from '@/components/molecules/Head';
import SectionHeading from '@/components/molecules/SectionHeading';
import MainSoloBanner from '@/components/organisms/Home/MainSoloBanner';
import BandCatalog from '@/components/organisms/Bands/BandCatalog';
import { bands, bandsSection } from '@/mocks/Bands';

export default function Productions() {
    return (
        <>
        <Layout>
            <Head />
            <main>
                <MainSoloBanner />

                <section id="bands" aria-labelledby="bands-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 md:px-8 md:py-24">
                    <SectionHeading
                        as="h1"
                        id="bands-title"
                        eyebrow={bandsSection.eyebrow}
                        title={bandsSection.title}
                        description={bandsSection.description}
                    />

                    <div className="mt-10 flex flex-col gap-8">
                        {bands.map((band) => (
                            <BandCatalog key={band.slug} band={band} />
                        ))}
                    </div>
                </section>
            </main>
        </Layout>
        </>
    )
}
