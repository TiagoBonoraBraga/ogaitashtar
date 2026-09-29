import Layout from "@/components/templates/Layout";
import Head from "@/components/molecules/Head";
import MainHero from "@/components/organisms/Home/MainHero";
import MainSoloBanner from "@/components/organisms/Home/MainSoloBanner";
import MainCard from "@/components/organisms/Home/MainCard";
import Whatsapp from "@/components/atoms/Whatsapp";

export default function Home() {
  return (
    <>
      <Layout>
        <Head />
        <main>
          <MainHero />
          <MainSoloBanner />
          <MainCard />
          <Whatsapp />
        </main>
      </Layout>
    </>
  )
}
