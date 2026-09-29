import Link from "next/link";
import Image from "next/image";
import type { SocialLinks } from "@/types/album";

interface CustomLogoSocialMediaProps {
    links: SocialLinks;
}

export default function CustomLogoSocialMedia({ links }: CustomLogoSocialMediaProps) {
    const socialMedias = [
        { href: links.linkFace, src: links.urlMediaFace, alt: "logo Facebook" },
        { href: links.linkInstagram, src: links.urlMediaInstagram, alt: "logo Instagram" },
        { href: links.linkYoutube, src: links.urlMediaYoutube, alt: "logo Youtube" },
        { href: links.linkSpotify, src: links.urlMediaSpotify, alt: "logo Spotify" },
    ];

    return (
        <>
            {socialMedias.map((media) => (
                <div key={media.alt} className="cursor-pointer">
                    <Link href={media.href} className="target-blank">
                        <Image
                            src={media.src}
                            alt={media.alt}
                            width={30}
                            height={30}
                        />
                    </Link>
                </div>
            ))}
        </>
    )
}
