import Image, { type ImageProps } from "next/image";

type CustomImageProps = Pick<ImageProps, "src" | "alt" | "width" | "height">;

export default function CustomImage({ src, alt, width, height }: CustomImageProps) {
    return (
        <>
        <Image 
            src={src}
            alt={alt}
            width={width}
            height={height}
        />
        </>
    )
}
