import { useMemo, useState } from 'react';
import { CarFront, Search } from 'lucide-react';
import Nav from '../components/Nav';
import { legendaryCars } from '../data/legendaryCars';
import '../styles/LegendaryCars.scss';

function LegendaryCars() {
  const [search, setSearch] = useState('');
  const visibleCars = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('fr');

    if (!query) {
      return legendaryCars;
    }

    return legendaryCars.filter((car) =>
      `${car.name} ${car.category} ${car.description}`.toLocaleLowerCase('fr').includes(query),
    );
  }, [search]);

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
        <div className="catalog-count" aria-label={`${legendaryCars.length} voitures dans la collection`}>
          <strong>{String(legendaryCars.length).padStart(2, '0')}</strong>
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

        {visibleCars.length > 0 ? (
          <div className="car-grid">
            {visibleCars.map((car, index) => (
              <article className="car-card" key={car.id}>
                <div
                  className={`car-card-visual${car.image ? ' has-image' : ' image-placeholder'}`}
                  style={car.image ? { backgroundImage: `url(${car.image})` } : undefined}
                  role="img"
                  aria-label={car.image ? `Photographie de ${car.name}` : `Emplacement photo pour ${car.name}`}
                >
                  {!car.image && <CarFront className="car-placeholder-icon" aria-hidden="true" />}
                  <span className="car-card-index">{String(index + 1).padStart(2, '0')}</span>
                </div>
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
    </main>
  );
}

export default LegendaryCars;
