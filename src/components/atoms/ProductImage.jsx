function ProductImage({ src, alt, label, number }) {
  return (
    <div className="product-image">
      <img src={src} alt={alt} loading="lazy" />
      <span className="product-image__number">{number}</span>
      <span className="product-image__label">{label}</span>
    </div>
  )
}

export default ProductImage
