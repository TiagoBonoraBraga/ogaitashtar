import Layout from "@/components/templates/Layout";
import Head from "@/components/molecules/Head"
import ImageGallery from "@/components/organisms/Gallery/ImageGallery";

export default function Gallery() {
    return (
        <>
        <Layout>
            <Head />
            <main>
                <ImageGallery />
            </main>
        </Layout>
        </>
    )
}
