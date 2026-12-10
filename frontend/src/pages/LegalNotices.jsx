import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import '../styles/LegalNotices.scss';

function LegalNotices() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <Nav />
      </header>

      <article className="legal-content">
        <p className="legal-eyebrow">INFORMATIONS DU SITE</p>
        <h1>Mentions <em>légales.</em></h1>
        <p className="legal-draft-notice">
          Page préparatoire : les champs entre crochets sont à compléter et à vérifier avant la mise en ligne définitive.
        </p>

        <section>
          <h2>Éditeur du site</h2>
          <dl>
            <div><dt>Nom ou raison sociale</dt><dd>[À compléter]</dd></div>
            <div><dt>Statut juridique</dt><dd>[À compléter]</dd></div>
            <div><dt>Adresse</dt><dd>[Adresse du domicile professionnel ou du siège social à compléter]</dd></div>
            <div><dt>Téléphone</dt><dd>[À compléter]</dd></div>
            <div><dt>Adresse e-mail</dt><dd>[À compléter]</dd></div>
            <div><dt>Immatriculation</dt><dd>[Numéro et registre, si applicable]</dd></div>
          </dl>
        </section>

        <section>
          <h2>Direction de la publication</h2>
          <p>[Nom du directeur ou de la directrice de la publication à compléter]</p>
        </section>

        <section>
          <h2>Hébergement</h2>
          <dl>
            <div><dt>Hébergeur</dt><dd>[Nom ou raison sociale à compléter]</dd></div>
            <div><dt>Adresse</dt><dd>[Adresse de l’hébergeur à compléter]</dd></div>
            <div><dt>Téléphone</dt><dd>[Téléphone de l’hébergeur à compléter]</dd></div>
          </dl>
        </section>

        <section>
          <h2>Données personnelles et traceurs</h2>
          <p>
            Les informations sur les données personnelles et les traceurs seront ajoutées après vérification des services utilisés et de leur configuration en production.
          </p>
        </section>
      </article>

      <footer className="legal-footer">
        <span>© {new Date().getFullYear()} Auto Classique Thierry Desmet Deulémont</span>
        <Link to="/">Retour à l’accueil</Link>
      </footer>
    </main>
  );
}

export default LegalNotices;
