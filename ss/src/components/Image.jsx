import React from 'react'
import { IKImage } from 'imagekitio-react'
export const Image = ({ className, src, w, h, alt }) => {
    return (
        <div>
            <IKImage
                urlEndpoint={import.meta.env.VITE_IMAGEKIT_URL}
                className={className}
                path={src}
                alt={alt}
                lqip={{ active: true, quality: 20 }}
                width={w}
                height={h}
            />
        </div>
    )
}
