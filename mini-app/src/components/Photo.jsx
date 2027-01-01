// Fonsiz rasmlar (svg, png) erkin turadi, oddiy fotolar esa ramkani to'ldiradi
export const isCutout = (url) => /\.(svg|png)(\?|$)/i.test(url);

// Pexels kerakli o'lchamni o'zi beradi: kichik rasm uchun kichik fayl yuklanadi
const sized = (url, size) =>
  url.startsWith("https://images.pexels.com/")
    ? url.replace(/([?&])(w|h)=\d+/g, `$1$2=${size}`)
    : url;

export default function Photo({ product, size = 400, className = "", alt = "", ...rest }) {
  const kind = isCutout(product.imageUrl) ? "cutout" : "photo";
  return (
    <span className={`pic ${kind} ${className}`}>
      <img src={sized(product.imageUrl, size)} alt={alt} {...rest} />
    </span>
  );
}
