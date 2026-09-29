import Image from "next/image";
import type { ImageItem } from "@/types/media";

interface ImageGridProps {
    images: ImageItem[];
    className?: string;
}

export default function ImageGrid({ images, className = "" }: ImageGridProps) {
    // com quantidade ímpar, a última foto ocupa a linha inteira no mobile
    const lastSpansRow = images.length % 2 === 1;

    return (
        <ul className={`grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4 ${className}`}>
            {images.map((image, index) => {
                const isLast = index === images.length - 1;
                const spanClassName = lastSpansRow && isLast ? "col-span-2 aspect-[3/1] md:col-span-1 md:aspect-[3/2]" : "aspect-[3/2]";
                return (
                    <li key={image.src} className={`group relative overflow-hidden rounded-xl bg-surface-2 ${spanClassName}`}>
                        <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="(min-width: 768px) 20vw, 50vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
                        />
                    </li>
                );
            })}
        </ul>
    );
}
