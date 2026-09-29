import ContactForm from "../../molecules/ContactForm";
import ContainerInfoContact from "../../molecules/ContainerInfoContact";

export default function MainContact() {
    return (
        <>
            <div className="container mx-auto mt-4 mb-24 md:px-6">
                <section className="mb-32">
                    <div
                        className="relative h-[300px] overflow-hidden rounded-lg bg-[url('/images/contatoImage.jpg')] bg-cover bg-[50%] bg-no-repeat">
                    </div>
                    <div className="container px-6 md:px-12">
                        <div className="-mt-[100px] block rounded-lg border border-border bg-surface/80 px-6 py-12 text-foreground shadow-lg backdrop-blur-[30px] md:py-16 md:px-12">
                                <ContainerInfoContact />                           
                            <div className="mx-auto max-w-[700px]">
                                <ContactForm />                               
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
