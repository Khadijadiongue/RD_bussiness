import { useState } from 'react'
import BrandMark from './components/atoms/BrandMark.jsx'
import ProductGallery from './components/organisms/ProductGallery.jsx'
import ambreRoyalImage from './assets/ambre-royal.jpg'
import fleurBlancheImage from './assets/fleur-blanche.jpg'
import './App.css'

function App() {
  const [cartItems, setCartItems] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const addToCart = (product) => {
    setCartItems((items) => [...items, product])
  }

  const cartTotal = cartItems.reduce((total, product) => total + product.priceValue, 0)

  return (
    <>
      <div className="announcement">
        <span>RD BUSINESS</span>
        <span>Des essentiels choisis avec soin, pour chaque jour.</span>
      </div>

      <main className="storefront">
        <header className="site-header">
          <BrandMark />
          <nav className="site-nav" aria-label="Navigation principale">
            <a href="#accueil">Accueil</a>
            <a href="#boutique">La boutique</a>
            <a href="#maison">Notre univers</a>
          </nav>
          <div className="cart-wrap">
            <button
              className="cart-button"
              type="button"
              aria-expanded={isCartOpen}
              aria-controls="cart-panel"
              onClick={() => setIsCartOpen((open) => !open)}
            >
              <span className="cart-button__label">Mon panier</span>
              <span className="cart-button__count" aria-live="polite">
                {cartItems.length}
              </span>
            </button>
            {isCartOpen && (
              <aside
                className="cart-panel"
                id="cart-panel"
                aria-label="Contenu du panier"
              >
                <div className="cart-panel__heading">
                  <h2>Votre panier</h2>
                  <button
                    className="cart-panel__close"
                    type="button"
                    aria-label="Fermer le panier"
                    onClick={() => setIsCartOpen(false)}
                  >
                    ×
                  </button>
                </div>
                {cartItems.length === 0 ? (
                  <p className="cart-panel__empty">Votre panier est encore vide.</p>
                ) : (
                  <>
                    <ul className="cart-panel__items">
                      {cartItems.map((product, index) => (
                        <li key={`${product.id}-${index}`}>
                          <span>{product.name}</span>
                          <span>{product.price}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="cart-panel__total">
                      <span>Sous-total</span>
                      <strong>{cartTotal.toLocaleString('fr-FR')} FCFA</strong>
                    </p>
                  </>
                )}
                <button
                  className="button button--quiet"
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                >
                  Continuer mes achats
                </button>
              </aside>
            )}
          </div>
        </header>

        <section className="hero" id="accueil" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow">L’ART DE LA PARFUMERIE</p>
            <h1 id="hero-title">Un parfum, une présence.</h1>
            <p className="hero__description">
              Découvrez une sélection de parfums raffinés, choisis pour laisser
              une signature mémorable à chaque occasion.
            </p>
            <a className="button button--primary" href="#boutique">
              Découvrir la collection <span aria-hidden="true">→</span>
            </a>
            <p className="hero__note">Huit fragrances. Une allure unique.</p>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero__sun" />
            <img
              className="hero__image hero__image--sunglasses"
              src={ambreRoyalImage}
              alt="Flacon de parfum Ambre Royal"
            />
            <img
              className="hero__image hero__image--watch"
              src={fleurBlancheImage}
              alt="Flacon de parfum Fleur Blanche"
            />
            <span className="hero__seal">RD<br />01</span>
          </div>
        </section>

        <section className="shop-section" id="boutique" aria-labelledby="shop-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SÉLECTION RD BUSINESS</p>
              <h2 id="shop-title">À découvrir maintenant</h2>
            </div>
            <span className="section-heading__count">08 pièces</span>
          </div>
          <ProductGallery onAdd={addToCart} cartItems={cartItems} />
        </section>

        <section className="brand-note" id="maison">
          <p className="eyebrow">L’UNIVERS RD BUSINESS</p>
          <p className="brand-note__copy">
            Des fragrances choisies pour leur caractère, leur élégance et la
            qualité de leur composition.
          </p>
        </section>

        <footer className="site-footer">
          <BrandMark />
          <span>© 2026 RD Business — La sélection du moment.</span>
        </footer>
      </main>
    </>
  )
}

export default App
