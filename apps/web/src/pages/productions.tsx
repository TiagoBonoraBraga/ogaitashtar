import { useState } from 'react';
import dynamic from 'next/dynamic';
import Layout from '@/components/templates/Layout';
import Head from '@/components/molecules/Head';
import CustomImage from '@/components/atoms/CustomImage';
import MainsoloBanner from '@/components/organisms/Home/MainSoloBanner';
const AlmaNegraDiscografy = dynamic(() => import('@/components/organisms/Discografy/AlmaNegraDiscografy'));
const TripaDiscografy = dynamic(() => import('@/components/organisms/Discografy/TripaDiscografy'));
const SemFuturoDiscografy = dynamic(() => import('@/components/organisms/Discografy/SemFuturoDiscografy'));
const FeridaDiscografy = dynamic(() => import('@/components/organisms/Discografy/FeridaDiscografy'));

export default function Productions() {
    const [isVisibleAlma, setAlbumCardAlmaStatus] = useState(false);
    const [isVisibleTripa, setAlbumCardTripaStatus] = useState(false);
    const [isVisibleSf, setAlbumCardSfStatus] = useState(false);
    const [isVisibleFerida, setAlbumCardFeridaStatus] = useState(false);
    return (
        <>
        <Layout>
            <Head />
            <main className='bg-background'>
                <MainsoloBanner />
                <div className=' ss:w-full  py-5 '>       
                    <div 
                        onClick={() => {
                            setAlbumCardAlmaStatus(!isVisibleAlma);
                        }}
                    >
                        <div className="flex flex-row justify-center items-center cursor-pointer rounded-xs border border-border bg-white transition-colors hover:border-primary">
                                    <CustomImage
                                        src="/images/logoAlma.png"
                                        alt="Logo Alma Negra"
                                        width={300}
                                        height={200}
                                    />
                                </div>    
                    </div>         
                {isVisibleAlma && <AlmaNegraDiscografy />}                
                </div>

                <div className=' ss:w-full py-5'>       
                    <div 
                        onClick={() => {
                            setAlbumCardTripaStatus(!isVisibleTripa);
                        }}
                    >
                        <div className="flex flex-row justify-center items-center cursor-pointer rounded-xs border border-border bg-white transition-colors hover:border-primary">
                                    <CustomImage
                                        src="/images/logoTripanossoma.jpeg"
                                        alt="Logo Tripanossoma"
                                        width={300}
                                        height={200}
                                    />
                                </div>    
                    </div>         
                {isVisibleTripa && <TripaDiscografy />}                
                </div>
                <div className=' ss:w-full py-5'>       
                    <div 
                        onClick={() => {
                            setAlbumCardSfStatus(!isVisibleSf);
                        }}
                    >
                        <div className="flex flex-row justify-center items-center cursor-pointer rounded-xs border border-border bg-white transition-colors hover:border-primary">
                                    <CustomImage
                                        src="/images/sflogo.jpg"
                                        alt="Logo Sem Futuro"
                                        width={300}
                                        height={150}
                                    />
                                </div>    
                    </div>         
                {isVisibleSf && <SemFuturoDiscografy />}                
                </div>
                <div className=' ss:w-full py-5'>       
                    <div 
                        onClick={() => {
                            setAlbumCardFeridaStatus(!isVisibleFerida);
                        }}
                    >
                        <div className="flex flex-row justify-center items-center cursor-pointer rounded-xs border border-border bg-white transition-colors hover:border-primary">
                                    <CustomImage
                                        src="/images/logoFerida.jpeg"
                                        alt="Logo Ferida Aberta"
                                        width={300}
                                        height={200}
                                    />
                                </div>    
                    </div>         
                {isVisibleFerida && <FeridaDiscografy />}                
                </div>

            </main>
        </Layout>

        </>
    )
}