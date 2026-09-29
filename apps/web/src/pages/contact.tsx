import Layout from "@/components/templates/Layout";
import Head from "@/components/molecules/Head";
import SectionHeading from "@/components/molecules/SectionHeading";
import MainContact from "@/components/organisms/Home/MainContact";
import { contactSection } from "@/mocks/Contact";

export default function Contact() {
    return (
        <>
        <Layout>
            <Head />
            <main className="py-10 md:py-16">
                <section aria-labelledby="contact-title">
                    <div className="mx-auto max-w-7xl px-4 md:px-8">
                        <SectionHeading
                            as="h1"
                            id="contact-title"
                            eyebrow={contactSection.eyebrow}
                            title={contactSection.title}
                            description={contactSection.description}
                        />
                    </div>
                    <div className="mt-10 pb-8">
                        <MainContact />
                    </div>
                </section>
            </main>
        </Layout>
        </>
    )
}
