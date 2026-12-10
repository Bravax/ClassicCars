import { useState } from 'react';
import { Link } from 'react-router-dom';
import Nav from '../components/Nav';
import '../styles/ViewStats.scss';

const pageNames = {
  '/': 'Accueil',
  '/Events': 'Événements',
  '/LegendaryCars': 'Voitures de légende',
  '/Restorations': 'Rénovations',
  '/About': 'À propos',
  '/Contact': 'Contact',
  '/MentionsLegales': 'Mentions légales',
};

function ViewStats() {
  const [password, setPassword] = useState('');
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  async function loadStats(event) {
    event?.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/views/stats', {
        headers: { Authorization: `Bearer ${password}` },
        cache: 'no-store',
      });
      const result = await response.json();

      if (!response.ok) {
        setStats(null);
        setError(
          result.error === 'stats_unconfigured'
            ? 'Le compteur est prêt, mais le mot de passe doit être configuré sur le serveur.'
            : 'Mot de passe incorrect ou compteur indisponible.',
        );
        return;
      }

      setStats(result);
    } catch {
      setStats(null);
      setError('Impossible de joindre le serveur du compteur.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="stats-page">
      <header className="stats-header"><Nav /></header>
      <section className="stats-content">
        <p className="stats-eyebrow">ESPACE GARAGISTE</p>
        <h1>Vues du <em>site.</em></h1>
        <p className="stats-intro">
          Consultez le nombre de pages vues au total et le détail par page. Le compteur ne mémorise pas l’identité des visiteurs.
        </p>

        <form className="stats-login" onSubmit={loadStats}>
          <label htmlFor="stats-password">Mot de passe d’accès</label>
          <div className="stats-login-row">
            <input
              id="stats-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <button type="submit" disabled={isLoading}>
              {isLoading ? 'Chargement…' : stats ? 'Actualiser' : 'Voir les statistiques'}
            </button>
          </div>
          {error && <p className="stats-error" role="alert">{error}</p>}
        </form>

        {stats && (
          <section className="stats-results" aria-live="polite">
            <p className="stats-total"><strong>{new Intl.NumberFormat('fr-FR').format(stats.total)}</strong> pages vues au total</p>
            <h2>Détail par page</h2>
            <ul>
              {Object.entries(stats.pages)
                .sort(([, first], [, second]) => second - first)
                .map(([path, count]) => (
                  <li key={path}>
                    <span>{pageNames[path] || path}</span>
                    <strong>{new Intl.NumberFormat('fr-FR').format(count)}</strong>
                  </li>
                ))}
            </ul>
          </section>
        )}

        <Link className="stats-back" to="/">Retour à l’accueil</Link>
      </section>
    </main>
  );
}

export default ViewStats;
