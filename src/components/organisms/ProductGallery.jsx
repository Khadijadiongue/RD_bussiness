import ProductCard from '../molecules/ProductCard.jsx'
import ambreRoyalImage from '../../assets/ambre-royal.jpg'
import fleurBlancheImage from '../../assets/fleur-blanche.jpg'
import oudNoirImage from '../../assets/oud-noir.jpg'
import santalBlancImage from '../../assets/santal-blanc.jpg'
import roseSaharaImage from '../../assets/rose-sahara.jpg'
import citrusVelvetImage from '../../assets/citrus-velvet.jpg'
import muscSoirImage from '../../assets/musc-soir.jpg'
import vanilleDoreeImage from '../../assets/vanille-doree.jpg'

const products = [
  {
    id: 'ambre-royal',
    name: 'Ambre Royal',
    category: 'Eau de parfum · Ambre boisé',
    price: '24 500 FCFA',
    priceValue: 24500,
    image: ambreRoyalImage,
    imageAlt: 'Flacon de parfum ambré posé sur une surface claire',
    label: 'NOUVEAUTÉ',
  },
  {
    id: 'fleur-blanche',
    name: 'Fleur Blanche',
    category: 'Eau de parfum · Floral frais',
    price: '18 900 FCFA',
    priceValue: 18900,
    image: fleurBlancheImage,
    imageAlt: 'Flacon de parfum blanc entouré de fleurs',
    label: 'COUP DE CŒUR',
  },
  {
    id: 'oud-noir',
    name: 'Oud Noir',
    category: 'Parfum intense · Oud épicé',
    price: '32 000 FCFA',
    priceValue: 32000,
    image: oudNoirImage,
    imageAlt: 'Flacon de parfum sombre sur fond élégant',
    label: 'ÉDITION LIMITÉE',
  },
  {
    id: 'santal-blanc',
    name: 'Santal Blanc',
    category: 'Eau de parfum · Bois doux',
    price: '21 500 FCFA',
    priceValue: 21500,
    image: santalBlancImage,
    imageAlt: 'Flacon de parfum beige dans une ambiance naturelle',
    label: 'BEST-SELLER',
  },
  {
    id: 'rose-sahara',
    name: 'Rose Sahara',
    category: 'Eau de parfum · Floral oriental',
    price: '27 000 FCFA',
    priceValue: 27000,
    image: roseSaharaImage,
    imageAlt: 'Bouteille de parfum rose aux notes florales',
    label: 'EXCLUSIVITÉ',
  },
  {
    id: 'citrus-velvet',
    name: 'Citrus Velvet',
    category: 'Eau de toilette · Agrumes musqués',
    price: '16 800 FCFA',
    priceValue: 16800,
    image: citrusVelvetImage,
    imageAlt: 'Flacon de parfum aux teintes lumineuses',
    label: 'FRAIS',
  },
  {
    id: 'musc-soir',
    name: 'Musc du Soir',
    category: 'Extrait de parfum · Musc chaleureux',
    price: '35 500 FCFA',
    priceValue: 35500,
    image: muscSoirImage,
    imageAlt: 'Flacon de parfum élégant sur fond sombre',
    label: 'SIGNATURE',
  },
  {
    id: 'vanille-doree',
    name: 'Vanille Dorée',
    category: 'Eau de parfum · Vanille gourmande',
    price: '22 500 FCFA',
    priceValue: 22500,
    image: vanilleDoreeImage,
    imageAlt: 'Flacon de parfum doré dans une lumière chaleureuse',
    label: 'CHALEUREUX',
  },
]

function ProductGallery({ onAdd, cartItems }) {
  return (
    <div className="product-showcase">
      <p className="gallery-hint">
        Faites glisser pour découvrir <span aria-hidden="true">→</span>
      </p>
      <div
        className="product-gallery"
        role="list"
        aria-label="Sélection de huit parfums"
      >
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onAdd={onAdd}
            isInCart={cartItems.some((item) => item.id === product.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default ProductGallery
