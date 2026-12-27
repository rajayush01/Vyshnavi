import { ImgHTMLAttributes, useEffect, useRef, useState } from "react";

/**
 * A normal <img> that shows the product loader until the picture arrives.
 * No wrapper element, so existing layout classes keep working.
 */
const ProductImage = ({
  src,
  className = "",
  onLoad,
  onError,
  ...rest
}: ImgHTMLAttributes<HTMLImageElement>) => {
  const ref = useRef<HTMLImageElement>(null);
  const [doneSrc, setDoneSrc] = useState<string>();

  // Cached images can finish before React attaches onLoad
  useEffect(() => {
    if (ref.current?.complete) setDoneSrc(src);
  }, [src]);

  return (
    <img
      {...rest}
      ref={ref}
      src={src}
      className={`${className} ${doneSrc !== src ? "product-loading" : ""}`}
      onLoad={(e) => {
        setDoneSrc(src);
        onLoad?.(e);
      }}
      onError={(e) => {
        setDoneSrc(src);
        onError?.(e);
      }}
    />
  );
};

export default ProductImage;
