// Fonsiz rasmlar (svg, png) erkin turadi, oddiy fotolar esa ramkani to'ldiradi
export const isCutout = (url) => /\.(svg|png)(\?|$)/i.test(url);

export default function Photo({ product, className = "", alt = "", ...rest }) {
  const kind = isCutout(product.imageUrl) ? "cutout" : "photo";
  return (
    <span className={`pic ${kind} ${className}`}>
      <img src={product.imageUrl} alt={alt} {...rest} />
    </span>
  );
}
