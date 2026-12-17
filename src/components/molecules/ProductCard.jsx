import ProductImage from '../atoms/ProductImage.jsx'

function ProductCard({ product, index, onAdd, isInCart }) {
  return (
    <article className="product-card" role="listitem">
      <ProductImage
        src={product.image}
        alt={product.imageAlt}
        label={product.label}
        number={`0${index + 1}`}
      />
      <div className="product-card__details">
        <div>
          <h2 className="product-card__name">{product.name}</h2>
          <p className="product-card__category">{product.category}</p>
        </div>
        <p className="product-card__price">{product.price}</p>
      </div>
      <button
        className="button button--add"
        type="button"
        onClick={() => onAdd(product)}
      >
        {isInCart ? 'Ajouter à nouveau' : 'Ajouter au panier'}
        <span aria-hidden="true">+</span>
      </button>
    </article>
  )
}

export default ProductCard
