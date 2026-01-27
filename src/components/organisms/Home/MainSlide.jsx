import { useState } from "react";
import { BsChevronCompactLeft, BsChevronCompactRight } from "react-icons/bs";
import { RxDotFilled } from "react-icons/rx";

export default function MainSlide() {
	const slides = [
		{
			url: "/images/Kiss1400x600.jpg",
		},
		{
			url: "/images/rollerTrue1400x600.jpg",
		},
		{
			url: "/images/eupedrera1400x600.jpg",
		},
		{
			url: "/images/trilhasLagoinha1400x600.jpg",
		},
	];
	// console.log("esses", slides);

	const [currentIndex, setCurrentIndex] = useState(0);

	setTimeout(() => {
		prevSlide();
	}, "5000");

	const prevSlide = () => {
		const isFirstSlide = currentIndex === 0;
		const newIndex = isFirstSlide ? slides.length - 1 : currentIndex - 1;
		setCurrentIndex(newIndex);
	};

	const nextSlide = () => {
		const isLastSlide = currentIndex === slides.length - 1;
		const newIndex = isLastSlide ? 0 : currentIndex + 1;
		setCurrentIndex(newIndex);
	};

	const goToSlide = (slideIndex) => {
		setCurrentIndex(slideIndex);
	};

	// usar com Next.js e Image tag - const slides = [image, image, image] -  <Image src={slides[currentIndex]} alt="ImageDescription" width={YourSSWidth} height={YourSSHeight}/> */

	return (
		<div className="max-w-[1500px] h-[800px] w-full m-auto py-20 px-4 relative group ">
			<div
				style={{ backgroundImage: `url(${slides[currentIndex].url})` }}
				className="w-full h-full rounded-2xl bg-center bg-cover  duration-500 mt-10 mb-9"
			></div>
			{/* Left Arrow*/}
			<div className="hidden group-hover:block absolute top=[50%] -translate-x-0 translate-y-[-550%] left-5 text-2xl rounded-full p-2  text-white-500 cursor-pointer">
				<BsChevronCompactLeft onClick={prevSlide} size={50} />
			</div>
			{/* Right Arrow*/}
			<div className="hidden group-hover:block absolute top=[50%] -translate-x-0 translate-y-[-550%] right-5 text-2xl rounded-full p-2  text-white-500 cursor-pointer">
				<BsChevronCompactRight onClick={nextSlide} size={50} />
			</div>
			<div className="flex top-4 justify-center py-2 ">
				{slides.map((slide, slideIndex) => (
					<button
                        type="button"
						key={slide.url}
						onClick={() => goToSlide(slideIndex)}
						onKeyDown={(e) => e.key === 'Enter' && goToSlide(slideIndex)}
						className="text-2xl cursor-pointer"
						aria-label={`Go to slide ${slideIndex + 1}`}
					>
						<RxDotFilled />
					</button>
				))}
			</div>
		</div>
	);
}
