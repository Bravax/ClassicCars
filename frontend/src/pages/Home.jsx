import '../styles/Home.scss';
import logo from '../assets/logoTD.png';
import { Link } from 'react-router-dom';

function Home() {
  const annee = new Date() .getFullYear()
  return (
    <main className="garage">
      <header>
        <h1>
          <img src={logo} alt="Logo" />
          Bienvenue
        </h1>
      </header>
      <section>
        <Link className="home-button" to="/LegendaryCars">Les voitures de légendes</Link>
        <Link className="home-button" to="/Events">Evenements</Link>
        <Link className="home-button" to="/Restorations">Rénovations</Link>
      </section>
      <footer>
        <p>&copy; {annee} Auto Classique Thierry D</p>
        <nav className="footer-links">
          <a href="#">Mentions légales</a>
          <a href="#">Contact</a>
        </nav>
      </footer>
    </main>
  );
}

export default Home;
