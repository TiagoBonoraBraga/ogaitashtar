import Layout from "@/components/templates/Layout";
import Head from "@/components/molecules/Head";
import SectionHeading from "@/components/molecules/SectionHeading";
import PhotoGallery from "@/components/organisms/Gallery/PhotoGallery";
import { galleryCategories, galleryPhotos, gallerySection } from "@/mocks/Gallery";

export default function Gallery() {
    return (
        <>
        <Layout>
            <Head />
            <main>
                <section id="gallery" aria-labelledby="gallery-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-10 md:px-8 md:py-16">
                    <SectionHeading
                        as="h1"
                        id="gallery-title"
                        eyebrow={gallerySection.eyebrow}
                        title={gallerySection.title}
                        description={gallerySection.description}
                    />
                    <div className="mt-10">
                        <PhotoGallery photos={galleryPhotos} categories={galleryCategories} />
                    </div>
                </section>
            </main>
        </Layout>
        </>
    )
}
