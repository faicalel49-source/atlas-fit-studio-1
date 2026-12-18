import { useState, type FormEvent, type ReactElement } from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Dumbbell,
  Instagram,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';

const logoPath = `${import.meta.env.BASE_URL}logo-atlas-fit-studio.png`;

const heroImage =
  'https://images.pexels.com/photos/13896067/pexels-photo-13896067.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600';

const navItems = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À propos', href: '#a-propos' },
  { label: 'Nos services', href: '#services' },
  { label: 'Nos produits', href: '#produits' },
  { label: 'Contact', href: '#contact' },
];

const services: Array<{
  number: string;
  title: string;
  description: string;
  image: string;
  icon: LucideIcon;
}> = [
  {
    number: '01',
    title: 'Musculation',
    description:
      'Un espace complet et des programmes structurés pour construire une force durable, à votre rythme.',
    image:
      'https://images.pexels.com/photos/28731776/pexels-photo-28731776.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
    icon: Dumbbell,
  },
  {
    number: '02',
    title: 'Fitness',
    description:
      'Des sessions dynamiques pour bouger, transpirer et retrouver une énergie qui vous ressemble.',
    image:
      'https://images.pexels.com/photos/28076/pexels-photo.jpg?auto=compress&cs=tinysrgb&h=900&w=1200',
    icon: Zap,
  },
  {
    number: '03',
    title: 'Coaching sportif',
    description:
      'Un accompagnement précis, humain et motivant pour transformer chaque objectif en résultat.',
    image:
      'https://images.pexels.com/photos/39219660/pexels-photo-39219660.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200',
    icon: Target,
  },
];

const products: Array<{
  name: string;
  description: string;
  price: string;
  image: string;
  tag: string;
}> = [
  {
    name: 'Gourde sportive',
    description: 'Hydratation simple et essentielle, à emporter partout.',
    price: '80 MAD',
    tag: 'Essentiel',
    image:
      'https://images.pexels.com/photos/16412053/pexels-photo-16412053.jpeg?auto=compress&cs=tinysrgb&h=900&w=900',
  },
  {
    name: 'Sac de sport',
    description: 'Un format pratique pour vos entraînements et vos déplacements.',
    price: '180 MAD',
    tag: 'Pratique',
    image:
      'https://images.pexels.com/photos/10501522/pexels-photo-10501522.jpeg?auto=compress&cs=tinysrgb&h=900&w=900',
  },
  {
    name: 'T-shirt de sport',
    description: 'Une coupe confortable qui suit chacun de vos mouvements.',
    price: '120 MAD',
    tag: 'Studio',
    image:
      'https://images.pexels.com/photos/13995911/pexels-photo-13995911.jpeg?auto=compress&cs=tinysrgb&h=900&w=900',
  },
  {
    name: 'Corde à sauter',
    description: 'Un accessoire léger pour intensifier vos séances où que vous soyez.',
    price: '60 MAD',
    tag: 'Cardio',
    image:
      'https://images.pexels.com/photos/6824816/pexels-photo-6824816.jpeg?auto=compress&cs=tinysrgb&h=900&w=900',
  },
];

const values: Array<{ icon: LucideIcon; title: string; text: string }> = [
  {
    icon: Trophy,
    title: 'Motivation',
    text: 'L’énergie collective pour garder le cap, séance après séance.',
  },
  {
    icon: ShieldCheck,
    title: 'Discipline',
    text: 'Des habitudes solides qui font la différence sur le long terme.',
  },
  {
    icon: Users,
    title: 'Accompagnement',
    text: 'Une équipe présente pour vous guider avec justesse et attention.',
  },
  {
    icon: Sparkles,
    title: 'Bien-être',
    text: 'Un entraînement qui renforce le corps et libère l’esprit.',
  },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const closeMenu = (): void => setIsMenuOpen(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  const handleProductAction = (productName: string): void => {
    setSelectedProduct(productName);
    window.setTimeout(() => setSelectedProduct(null), 3200);
  };

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#accueil" onClick={closeMenu} aria-label="Atlas Fit Studio, accueil">
            <img src={logoPath} alt="Atlas Fit Studio" />
            <span className="brand-caption">Marrakech · Maroc</span>
          </a>

          <nav className={`main-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Navigation principale">
            {navItems.map((item, index) => (
              <a key={item.href} href={item.href} onClick={closeMenu} className={index === 0 ? 'active' : ''}>
                <span className="nav-index">0{index + 1}</span>
                {item.label}
              </a>
            ))}
            <a className="header-cta" href="#contact" onClick={closeMenu}>
              Réserver une séance <ArrowUpRightIcon />
            </a>
          </nav>

          <button
            className="menu-toggle"
            type="button"
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section id="accueil" className="hero-section section-dark">
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="container hero-content">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> Studio de performance · Marrakech</p>
              <h1>Forgez votre<br /><em>meilleure</em> version.</h1>
              <p className="hero-description">
                Un espace pensé pour celles et ceux qui veulent aller plus loin. Entraînez-vous avec intention, progressez avec méthode.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#services">
                  Découvrir nos services <ArrowRight size={17} />
                </a>
                <a className="button button-ghost" href="#contact">
                  Nous contacter <ArrowDownRight size={17} />
                </a>
              </div>
              <div className="hero-metrics">
                <div><strong>06</strong><span>jours<br />sur 7</span></div>
                <div><strong>01</strong><span>lieu<br />d’exception</span></div>
                <div><strong>∞</strong><span>objectifs<br />possibles</span></div>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-wrap">
                <img src={heroImage} alt="Athlète masculin en plein entraînement dans une salle de sport sombre" loading="eager" decoding="async" />
                <div className="hero-image-overlay" />
                <div className="hero-image-label"><span className="pulse-dot" /> Train with purpose</div>
              </div>
              <div className="hero-side-note">
                <span>01 / 05</span>
                <span className="vertical-rule" />
                <span>Atlas Fit<br />Studio</span>
              </div>
              <div className="play-card">
                <span className="play-icon"><Play size={14} fill="currentColor" /></span>
                <span>Découvrir<br />l’expérience</span>
              </div>
            </div>
          </div>
          <a href="#a-propos" className="scroll-cue" aria-label="Voir à propos"><span /> Faire défiler</a>
        </section>

        <section id="a-propos" className="about-section section-light">
          <div className="container about-layout">
            <div className="section-intro">
              <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> À propos de nous</p>
              <h2>Pas juste une salle.<br /><em>Un état d’esprit.</em></h2>
              <p className="lead-copy">
                Atlas Fit Studio est un espace de transformation au cœur de Marrakech. Ici, chaque entraînement a un sens : vous aider à vous sentir plus fort, plus libre, plus vivant.
              </p>
              <a href="#contact" className="text-link">Parler à notre équipe <ArrowRight size={16} /></a>
            </div>

            <div className="about-collage">
              <div className="about-main-image image-frame">
                <img src="https://images.pexels.com/photos/31028213/pexels-photo-31028213.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1200" alt="Membre Atlas Fit Studio sur une machine de musculation" />
                <span className="image-stamp">Since<br /><strong>2024</strong></span>
              </div>
              <div className="about-small-image image-frame">
                <img src="https://images.pexels.com/photos/6455906/pexels-photo-6455906.jpeg?auto=compress&cs=tinysrgb&h=800&w=800" alt="Coach accompagnant une sportive pendant son effort" />
              </div>
              <div className="about-quote">
                <span>“</span>
                <p>La constance crée des résultats que la motivation seule ne peut pas atteindre.</p>
              </div>
            </div>
          </div>
          <div className="container values-row">
            {values.map(({ icon: Icon, title, text }) => (
              <div className="value-item" key={title}>
                <div className="value-icon"><Icon size={19} /></div>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="services-section section-dark">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <p className="eyebrow"><span className="eyebrow-line" /> Notre savoir-faire</p>
                <h2>Tout ce qu’il faut pour<br /><em>passer au niveau supérieur.</em></h2>
              </div>
              <p className="section-side-copy">Du premier mouvement au dernier effort, nous créons les conditions pour que vous soyez fier de chaque séance.</p>
            </div>

            <div className="services-grid">
              {services.map(({ number, title, description, image, icon: Icon }) => (
                <article className="service-card" key={title}>
                  <div className="service-image"><img src={image} alt={`${title} chez Atlas Fit Studio`} /><span className="service-number">{number}</span><div className="service-image-shade" /></div>
                  <div className="service-card-body">
                    <div className="service-icon"><Icon size={20} /></div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <a href="#contact" className="service-link">En savoir plus <ArrowUpRightIcon /></a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="produits" className="products-section section-light">
          <div className="container">
            <div className="section-heading-row products-heading">
              <div>
                <p className="eyebrow eyebrow-dark"><span className="eyebrow-line" /> La boutique Atlas</p>
                <h2>Les essentiels du<br /><em>mouvement.</em></h2>
              </div>
              <p className="section-side-copy dark-copy">Des pièces pensées pour accompagner votre rythme, au studio comme en dehors.</p>
            </div>
            <div className="products-grid">
              {products.map((product) => (
                <article className="product-card" key={product.name}>
                  <div className="product-image"><img src={product.image} alt={product.name} /><span className="product-tag">{product.tag}</span></div>
                  <div className="product-info">
                    <div><h3>{product.name}</h3><p>{product.description}</p></div>
                    <strong>{product.price}</strong>
                  </div>
                  <button type="button" className="product-button" onClick={() => handleProductAction(product.name)}>
                    Commander <ArrowUpRightIcon />
                  </button>
                </article>
              ))}
            </div>
            <p className="shop-note"><MessageCircle size={16} /> Commande et disponibilité à confirmer auprès de notre équipe.</p>
          </div>
        </section>

        <section id="contact" className="contact-section section-dark">
          <div className="container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> On se retrouve bientôt</p>
              <h2>Prêt à écrire<br /><em>la suite ?</em></h2>
              <p className="contact-lead">Une question, une envie de commencer ou simplement besoin d’un conseil ? Notre équipe vous répond avec plaisir.</p>
              <div className="contact-details">
                <a href="https://maps.google.com/?q=Rue+Abou+El+Abbas+Sebti+Marrakech" target="_blank" rel="noreferrer"><MapPin size={18} /><span><small>Nous trouver</small>Rue Abou El Abbas Sebti, Guéliz<br />Marrakech, Maroc</span></a>
                <a href="tel:+212524123456"><Phone size={18} /><span><small>Nous appeler</small>+212 5 24 12 34 56</span></a>
                <a href="mailto:bonjour@atlasfit.ma"><Mail size={18} /><span><small>Nous écrire</small>bonjour@atlasfit.ma</span></a>
              </div>
              <div className="opening-hours"><Clock3 size={17} /><span><strong>Horaires studio</strong><br />Lun — Sam · 06:30 — 22:00</span></div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>02</span><h3>Parlons de votre objectif.</h3></div>
              <div className="form-grid">
                <label><span>Nom complet</span><input type="text" name="name" placeholder="Votre nom" required /></label>
                <label><span>Adresse e-mail</span><input type="email" name="email" placeholder="vous@exemple.com" required /></label>
              </div>
              <label><span>Sujet</span><input type="text" name="subject" placeholder="Comment pouvons-nous vous aider ?" required /></label>
              <label><span>Message</span><textarea name="message" rows={5} placeholder="Dites-nous tout…" required /></label>
              <button className="button button-primary form-submit" type="submit">Envoyer le message <ArrowRight size={17} /></button>
              {submitted && <p className="form-success" role="status"><Check size={16} /> Merci, votre message a bien été envoyé. Nous revenons vers vous rapidement.</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-brand"><img src={logoPath} alt="Atlas Fit Studio" /><p>Build strength.<br />Live fully.</p></div>
          <div className="footer-links"><span>Navigation</span>{navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}</div>
          <div className="footer-social"><span>Suivez le mouvement</span><a href="#contact" aria-label="Instagram"><Instagram size={19} /></a><a href="mailto:bonjour@atlasfit.ma" aria-label="Envoyer un e-mail"><Mail size={19} /></a></div>
        </div>
        <div className="container footer-bottom"><span>© 2024 Atlas Fit Studio. Tous droits réservés.</span><span>Marrakech, Maroc <span className="footer-dot" /> Fait pour progresser</span></div>
      </footer>

      {selectedProduct && <div className="toast" role="status"><Check size={17} /> {selectedProduct} ajouté à votre demande.</div>}
    </div>
  );
}

function ArrowUpRightIcon(): ReactElement {
  return <ArrowUpRight size={15} />;
}

export default App;
