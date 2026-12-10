import { useEffect, useState } from 'react';
import '../styles/Home.scss';
import logo from '../assets/logoTD.png';
import dealership from '../assets/fordDealership.png';
import fordT from '../assets/fordT.jpg';
import xk120 from '../assets/xk120.png';
import { ArrowDown, ArrowRight, CarFront, CalendarDays, Wrench } from 'lucide-react';
import { Link } from 'react-router-dom';

const destinations = [
  { title: 'Voitures de légende', description: 'Des modèles iconiques qui ont marqué leur époque.', to: '/LegendaryCars', icon: CarFront, number: '01' },
  { title: 'Événements', description: 'Les rendez-vous et rassemblements à ne pas manquer.', to: '/Events', icon: CalendarDays, number: '02' },
  { title: 'Rénovations', description: 'Le savoir-faire et la passion au service du patrimoine.', to: '/Restorations', icon: Wrench, number: '03' },
];

function Home() {
  const annee = new Date().getFullYear();
  const [activeImage, setActiveImage] = useState(0);
  const heroImages = [dealership, fordT, xk120];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    // Rotate the hero photos every eight seconds.
    const imageTimer = window.setInterval(() => {
      setActiveImage((currentImage) =>
        currentImage + 1 === heroImages.length ? 0 : currentImage + 1,
      );
    }, 8000);

    return () => window.clearInterval(imageTimer);
  }, [heroImages.length]);

  return (
    <main className="home-page">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Auto Classique, accueil">
          <img src={logo} alt="" />
          <span><strong>AUTO CLASSIQUE</strong><small>THIERRY DESMET DEULÉMONT</small></span>
        </Link>
        <nav className="site-nav" aria-label="Navigation principale">
          <Link to="/LegendaryCars">Les voitures</Link>
          <Link to="/Restorations">Rénovations</Link>
          <Link to="/Events">Événements</Link>
          <Link className="nav-contact" to="/Contact">Nous contacter <ArrowRight className="nav-contact-icon" /></Link>
        </nav>
      </header>

      <section className="hero">
        {heroImages.map((image, index) => (
          <div
            aria-hidden="true"
            className={`hero-photo${activeImage === index ? ' is-active' : ''}`}
            key={image}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow"><span /> PASSION & PATRIMOINE AUTOMOBILE</p>
          <h1>Les belles histoires<br />ont <em>quatre roues.</em></h1>
          <p className="hero-copy">Un regard passionné sur les voitures classiques, leur histoire et celles et ceux qui les font vivre.</p>
          <Link className="hero-cta" to="/LegendaryCars">Explorer les voitures <ArrowRight className="hero-cta-icon" /></Link>
        </div>
        <div className="hero-caption"><span>01 — L’AUTOMOBILE, UNE HISTOIRE DE PASSION</span><span>DEPUIS TOUJOURS</span></div>
        <a className="scroll-cue" href="#univers" aria-label="Découvrir notre univers"><ArrowDown className="scroll-cue-icon" /></a>
      </section>

      <section className="discover" id="univers">
        <div className="discover-intro">
          <p className="eyebrow eyebrow-dark">NOTRE UNIVERS</p>
          <h2>Le charme de<br />l’automobile <em>d’hier.</em></h2>
          <p>Des lignes intemporelles, des mécaniques de caractère et des histoires qui méritent d’être racontées.</p>
        </div>
        <div className="destination-list">
          {destinations.map(({ title, description, to, icon: Icon, number }) => (
            <Link className="destination" to={to} key={to}>
              <span className="destination-number">{number}</span>
              <span className="destination-icon"><Icon className="destination-symbol" strokeWidth={1.6} /></span>
              <span className="destination-copy"><strong>{title}</strong><small>{description}</small></span>
              <ArrowRight className="destination-arrow" />
            </Link>
          ))}
        </div>
      </section>

      <footer className="site-footer">
        <span>© {annee} Auto Classique Thierry Desmet Deulémont</span>
        <span className="footer-note">FAIT AVEC PASSION, EN FRANCE</span>
        <Link to="/Contact">Contact <ArrowRight className="footer-contact-icon" /></Link>
        <Link to="/MentionsLegales">Mentions légales</Link>
        <Link to="/Stats">Espace garagiste</Link>
      </footer>
    </main>
  );
}

export default Home;
