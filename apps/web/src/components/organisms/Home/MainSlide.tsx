import { useEffect, useState } from "react";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import { RxDotFilled } from "react-icons/rx";

const slides = [
    {
        url: "/images/kiss1400x600.jpg"
    },
    {
        url: "/images/rollerTrue1400x600.jpg"
    },
    {
        url: "/images/eupedrera1400x600.jpg"
    },
    {
        url: "/images/trilhasLagoinha1400x600.jpg"
    }
]

const AUTOPLAY_INTERVAL_MS = 5000;

export default function MainSlide() {

    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        setCurrentIndex((index) => (index === 0 ? slides.length - 1 : index - 1));
    }

    const nextSlide = () => {
        setCurrentIndex((index) => (index === slides.length - 1 ? 0 : index + 1));
    }

    const goToSlide = (slideIndex: number) => {
        setCurrentIndex(slideIndex);
    }

    // troca automática de slide; o timer é reiniciado sempre que o slide muda
    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentIndex((index) => (index === 0 ? slides.length - 1 : index - 1));
        }, AUTOPLAY_INTERVAL_MS);
        return () => clearTimeout(timer);
    }, [currentIndex]);

// usar com Next.js e Image tag - const slides = [image, image, image] -  <Image src={slides[currentIndex]} alt="ImageDescription" width={YourSSWidth} height={YourSSHeight}/> */

    return (
        <>
        <div className="max-w-[1500px] h-[800px] w-full m-auto py-20 px-4 relative group ">
                <div style={{backgroundImage: `url(${slides[currentIndex].url})`}} className="w-full h-full rounded-2xl bg-center bg-cover duration-500 mt-10 mb-9"
                ></div>
            {/* Left Arrow*/}
            <div className="hidden group-hover:block absolute top=[50%] -translate-x-0 translate-y-[-550%] left-5 text-2xl rounded-full p-2  text-white-500 cursor-pointer">
                <BsChevronCompactLeft onClick={prevSlide} size={50}/>
            </div>
            {/* Right Arrow*/}
            <div className="hidden group-hover:block absolute top=[50%] -translate-x-0 translate-y-[-550%] right-5 text-2xl rounded-full p-2  text-white-500 cursor-pointer">
                <BsChevronCompactRight onClick={nextSlide} size={50}/>
            </div>
            <div className="flex top-4 justify-center py-2 ">
                {slides.map((slide, slideIndex) => (
                    <div key={slideIndex} onClick={() => goToSlide(slideIndex)} className="text-2xl cursor-pointer">
                        <RxDotFilled />
                    </div>
                ))}
            </div>
        </div>
        </>
    )
}
