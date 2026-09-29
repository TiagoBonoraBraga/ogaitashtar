import type { IframeHTMLAttributes } from "react";

type CustomIframeProps = IframeHTMLAttributes<HTMLIFrameElement>;

export default function CustomIframe({ width, height, src, title, frameBorder, allow, ...props }: CustomIframeProps) {
    return (
        <>
            <iframe
                width={width}
                height={height}
                src={src}
                title={title}
                frameBorder={frameBorder}
                allow={allow}
                {...props}
                >
            </iframe>
        </>
    )
}
