import { useEffect, useMemo, useState } from 'react';
import { CarFront, Search, X } from 'lucide-react';
import Nav from '../components/Nav';
import '../styles/LegendaryCars.scss';

function LegendaryCars() {
  const [search, setSearch] = useState('');
  const [cars, setCars] = useState([]);
  const [isLoadingCars, setIsLoadingCars] = useState(true);
  const [carsError, setCarsError] = useState(false);
  const [selectedCar, setSelectedCar] = useState(null);
  const visibleCars = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('fr');

    if (!query) {
      return cars;
    }

    return cars.filter((car) =>
      `${car.name} ${car.category} ${car.description}`.toLocaleLowerCase('fr').includes(query),
    );
  }, [cars, search]);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/legendary-cars', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Catalogue unavailable');
        }
        return response.json();
      })
      .then((catalog) => {
        if (!Array.isArray(catalog)) {
          throw new Error('Invalid catalogue');
        }
        setCars(catalog);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setCarsError(true);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setIsLoadingCars(false);
        }
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!selectedCar) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedCar(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selectedCar]);

  return (
    <main className="legendary-page">
      <header className="legendary-header">
        <Nav />
      </header>

      <section className="catalog-intro" aria-labelledby="catalog-title">
        <div className="catalog-intro-copy">
          <p className="catalog-eyebrow"><span /> NOTRE SELECTION</p>
          <h1 id="catalog-title">Les voitures<br /><em>de légende.</em></h1>
          <p className="catalog-lead">
            Des silhouettes inoubliables, des histoires de passion et des automobiles qui traversent le temps.
          </p>
        </div>
        <div className="catalog-count" aria-label={`${cars.length} voitures dans la collection`}>
          <strong>{isLoadingCars ? '…' : String(cars.length).padStart(2, '0')}</strong>
          <span>voitures<br />à découvrir</span>
        </div>
      </section>

      <section className="catalog" aria-label="Collection de voitures de légende">
        <div className="catalog-toolbar">
          <div>
            <p className="catalog-eyebrow catalog-eyebrow-dark">LE GARAGE</p>
            <h2>À chacune son histoire.</h2>
          </div>
          <label className="catalog-search">
            <Search className="catalog-search-icon" aria-hidden="true" />
            <span className="visually-hidden">Rechercher une voiture</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher une voiture"
            />
          </label>
        </div>

        {isLoadingCars ? (
          <p className="catalog-empty">Chargement du catalogue…</p>
        ) : carsError ? (
          <p className="catalog-empty" role="alert">
            Le catalogue est momentanément indisponible. Vérifiez que le serveur backend est démarré.
          </p>
        ) : visibleCars.length > 0 ? (
          <div className="car-grid">
            {visibleCars.map((car, index) => (
              <article className="car-card" key={car.id}>
                <button
                  type="button"
                  className={`car-card-visual${car.image ? ' has-image' : ' image-placeholder'}`}
                  style={car.image ? { backgroundImage: `url(${car.image})` } : undefined}
                  aria-label={`Afficher les informations et commentaires sur ${car.name}`}
                  onClick={() => setSelectedCar(car)}
                >
                  {!car.image && <CarFront className="car-placeholder-icon" aria-hidden="true" />}
                  <span className="car-card-index">{String(index + 1).padStart(2, '0')}</span>
                </button>
                <div className="car-card-copy">
                  <p className="car-card-category">{car.category}</p>
                  <h3>{car.name}</h3>
                  <p className="car-card-description">{car.description}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="catalog-empty">Aucune voiture ne correspond à « {search} ».</p>
        )}
      </section>

      <footer className="catalog-footer">
        <span>© {new Date().getFullYear()} Auto Classique Thierry Desmet Deulémont</span>
        <span>UNE PASSION QUI TRAVERSE LE TEMPS</span>
      </footer>

      {selectedCar && (
        <div
          className="car-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="car-lightbox-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCar(null);
            }
          }}
        >
          <div className="car-lightbox-panel">
            <div className="car-lightbox-image-wrap">
              {selectedCar.image ? (
                <img
                  className="car-lightbox-image"
                  src={selectedCar.image}
                  alt={selectedCar.name}
                />
              ) : (
                <CarFront className="car-lightbox-placeholder" aria-hidden="true" />
              )}
            </div>

            <aside className="car-lightbox-details">
              <button
                className="car-lightbox-close"
                type="button"
                aria-label="Fermer"
                onClick={() => setSelectedCar(null)}
              >
                <X aria-hidden="true" />
              </button>
              <p className="car-card-category">{selectedCar.category}</p>
              <h2 id="car-lightbox-title">{selectedCar.name}</h2>
              <p className="car-lightbox-year">Année : {selectedCar.year}</p>
              <p className="car-lightbox-description">{selectedCar.description}</p>
              {selectedCar.sourceUrl && (
                <a className="car-lightbox-source" href={selectedCar.sourceUrl} target="_blank" rel="noreferrer">
                  Consulter la source
                </a>
              )}

              <section className="car-lightbox-comments" aria-labelledby="car-lightbox-comments-title">
                <h3 id="car-lightbox-comments-title">Commentaires</h3>
                {selectedCar.comments?.length ? (
                  <ul>
                    {selectedCar.comments.map((comment, index) => (
                      <li key={`${selectedCar.id}-comment-${index}`}>{comment}</li>
                    ))}
                  </ul>
                ) : (
                  <p>Aucun commentaire pour cette voiture.</p>
                )}
              </section>
            </aside>
          </div>
        </div>
      )}
    </main>
  );
}

export default LegendaryCars;
