import Image, { type ImageProps } from "next/image";
import type { Img } from "@/lib/services";

type Props = Omit<ImageProps, "src" | "width" | "height" | "alt" | "placeholder" | "blurDataURL"> & { img: Img; alt?: string };

/** next/image with intrinsic size + blur-up placeholder taken from the photo manifest. */
export function Photo({ img, alt, ...rest }: Props) {
  return (
    <Image
      src={img.src}
      width={img.w}
      height={img.h}
      alt={alt ?? img.alt}
      placeholder={img.blur ? "blur" : "empty"}
      blurDataURL={img.blur}
      {...rest}
    />
  );
}
