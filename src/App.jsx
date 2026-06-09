import {
  Award,
  Check,
  ChefHat,
  Leaf,
  MessageCircle,
  PackageCheck,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  WHATSAPP_NUMBER,
  brandPillars,
  cheesecakeImages,
  flavors,
  sliceCards,
  testimonials,
  toppings,
  whatsappMessage,
} from './data.js';
import { FaInstagram } from "react-icons/fa";
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  whatsappMessage,
)}`;

function WhatsAppButton({ children = 'Commander via WhatsApp', variant = 'primary' }) {
  return (
    <a className={`btn btn-${variant}`} href={whatsappUrl} target="_blank" rel="noreferrer">
      <MessageCircle size={19} aria-hidden="true" />
      {children}
    </a>
  );
}

function Header() {
  const links = [
    ['Accueil', '#accueil'],
    ['Nos cheesecakes', '#cheesecakes'],
    ['Nos parts', '#parts'],
    ['À propos', '#apropos'],
    ['Commande', '#commande'],
    ['Contact', '#contact'],
  ];

  return (
    <header className="site-header">
      <a className="logo" href="#accueil" aria-label="La Cheesequerie, accueil">
        La Cheesequerie
      </a>
      <nav className="desktop-nav" aria-label="Navigation principale">
        {links.map(([label, href]) => (
          <a href={href} key={label}>
            {label}
          </a>
        ))}
      </nav>
      <div className="header-actions">
        <WhatsAppButton />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="accueil">
      <div className="hero-copy reveal">
        <p className="eyebrow">Boutique artisanale</p>
        <h1>L’art du cheesecake artisanal</h1>
        <p className="hero-text">
          Des cheesecakes onctueux, faits maison avec des ingrédients soigneusement sélectionnés.
        </p>
        <div className="button-row">
          <WhatsAppButton />
          <a className="btn btn-ghost" href="#cheesecakes">
            Découvrir nos saveurs
          </a>
        </div>
      </div>
      <div className="hero-visual reveal delay-1">
        <div className="hero-image-wrap">
          <img
            src={cheesecakeImages.hero}
            alt="Cheesecake artisanal vu du dessus dans une assiette claire"
          />
        </div>
        <div className="floating-card">
          <strong>100%</strong>
          <span>Fait maison</span>
        </div>
      </div>
    </section>
  );
}

function BrandIntro() {
  const icons = [ChefHat, Leaf, Sparkles, Award];

  return (
    <section className="section cream-band" id="apropos">
      <div className="section-heading centered reveal">
        <p className="eyebrow">Notre maison</p>
        <h2>Bienvenue chez La Cheesequerie</h2>
        <p>
          La Cheesequerie est une boutique spécialisée dans les cheesecakes artisanaux. Chaque
          recette est préparée avec précision, des bases biscuitées aux finitions gourmandes, pour
          offrir une pâtisserie moderne, chaleureuse et élégante.
        </p>
      </div>
      <div className="pillar-grid">
        {brandPillars.map((pillar, index) => {
          const Icon = icons[index];
          return (
            <article className="pillar-card reveal" style={{ '--delay': `${index * 80}ms` }} key={pillar}>
              <Icon aria-hidden="true" />
              <h3>{pillar}</h3>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function CheesecakeScroll() {
  return (
    <section className="section cheesecake-scroll" aria-labelledby="bases-title">
      <div className="section-heading centered reveal">
        <p className="eyebrow">Personnalisation</p>
        <h2 id="bases-title">5 bases, toppings infinis</h2>
        <p>
          Choisissez votre base préférée, puis personnalisez-la avec les toppings de votre choix.
        </p>
      </div>
      <div className="exploded-cheesecake reveal">
        {flavors.map((flavor, index) => (
          <div className={`cake-slice slice-${index + 1}`} key={flavor.name}>
            <img src={flavor.image} alt={`${flavor.name} vu en détail`} />
          </div>
        ))}
        <div className="cake-center">
          <span>La Cheesequerie</span>
        </div>
      </div>
    </section>
  );
}

function ProductCards() {
  return (
    <section className="section" id="cheesecakes">
      <div className="section-heading reveal">
        <p className="eyebrow">Nos cheesecakes</p>
        <h2>Nos saveurs principales</h2>
        <p>Choisissez une base signature et ajoutez vos toppings préférés au moment de commander.</p>
      </div>
      <div className="product-grid">
        {flavors.map((flavor, index) => (
          <article className="product-card reveal" style={{ '--delay': `${index * 70}ms` }} key={flavor.name}>
            <div className="product-image">
              <img src={flavor.image} alt={flavor.name} />
            </div>
            <div className="product-content">
              <h3>{flavor.name}</h3>
              <p>{flavor.description}</p>
              <span>Personnalisez avec vos toppings préférés</span>
              <a className="btn btn-card" href="#commande">
                Commander
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Toppings() {
  return (
    <section className="section toppings-section">
      <div className="section-heading centered reveal">
        <p className="eyebrow">Sur mesure</p>
        <h2>Ajoutez vos toppings préférés</h2>
        <p>Chaque cheesecake peut être personnalisé selon vos envies.</p>
      </div>
      <div className="chips reveal">
        {toppings.map((topping) => (
          <span key={topping}>{topping}</span>
        ))}
      </div>
    </section>
  );
}

function Parts() {
  return (
    <section className="section parts-section" id="parts">
      <div className="parts-copy reveal">
        <p className="eyebrow light">À emporter</p>
        <h2>Nos parts à emporter</h2>
        <p>Des parts individuelles élégantes, pratiques et gourmandes à emporter.</p>
        <ul>
          <li>
            <Check size={18} /> Portions soignées pour une pause raffinée
          </li>
          <li>
            <Check size={18} /> Saveurs signatures selon disponibilité
          </li>
          <li>
            <Check size={18} /> Coffrets de dégustation sur demande
          </li>
        </ul>
      </div>
      <div className="parts-cards reveal delay-1">
        {sliceCards.map((card) => (
          <article key={card.title}>
            <PackageCheck aria-hidden="true" />
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </article>
        ))}
      </div>
      <img src={cheesecakeImages.parts} alt="Assortiment de parts de cheesecake" />
    </section>
  );
}

function WhatsAppOrder() {
  const steps = [
    'Choisissez votre cheesecake',
    'Ajoutez vos toppings préférés',
    'Envoyez votre commande sur WhatsApp',
    'Nous vous confirmons les détails',
  ];

  return (
    <section className="section order-section" id="commande">
      <div className="order-card reveal">
        <div className="order-intro">
          <p className="eyebrow light">Commande</p>
          <h2>Commandez sur WhatsApp</h2>
          <p>
            Envoyez-nous un message avec le cheesecake souhaité, la taille, les toppings et la date
            de retrait ou de livraison.
          </p>
          <WhatsAppButton />
        </div>
        <div className="steps-grid">
          {steps.map((step, index) => (
            <article key={step}>
              <span>{index + 1}</span>
              <p>{step}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="section-heading centered reveal">
        <p className="eyebrow">Avis clients</p>
        <h2>Ils en parlent avec gourmandise</h2>
      </div>
      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <article className="testimonial-card reveal" style={{ '--delay': `${index * 80}ms` }} key={item.quote}>
            <p>“{item.quote}”</p>
            <span>{item.author}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer" id="contact">
      <div>
        <a className="logo" href="#accueil">
          La Cheesequerie
        </a>
        <p>© La Cheesequerie — Cheesecakes artisanaux</p>
      </div>
      <div className="footer-links">
        <a href={whatsappUrl} target="_blank" rel="noreferrer">
          Contact WhatsApp
        </a>
        <span>Horaires · Lun-Sam 9h-19h</span>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          <FaInstagram /> Instagram
        </a>
        <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer">
          <Send size={16} /> TikTok
        </a>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <BrandIntro />
        <CheesecakeScroll />
        <ProductCards />
        <Toppings />
        <Parts />
        <WhatsAppOrder />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
