import Image, { StaticImageData } from 'next/image';
import {} from 'react';

interface ImageProps {
    source: string | StaticImageData;
    alt: string;
    width?: number;
    height?: number;
    resizeMode?: string;
    className?: string;
    filler?: boolean;
}

export function CustomImage({source, width, height, alt, className, filler}: ImageProps) {
    return (
        
        <>
            {filler ? (
                <Image className={className} src={source} height={height} alt={alt} fill />
            ): (
                <Image className={className} src={source} width={width} height={height} alt={alt} />
            )}
            
        </>             
    )
}