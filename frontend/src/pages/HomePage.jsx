import { useNavigate } from 'react-router-dom';
import './HomePage.css';
import welcomeImage from '../assets/welcome.jpg';
import icon1 from '../assets/icon1.png';
import icon2 from '../assets/icon2.png';
import icon3 from '../assets/icon3.png';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage-container">
      {/* Section Hero avec image principale */}
      <div className="hero-section">
  <img 
    src={welcomeImage} 
    alt="Bienvenue" 
    className="homepage-image"
  />
  <div className="hero-overlay">
    <h1 className="hero-title">Bienvenue sur notre plateforme</h1>
    <p className="hero-subtitle">Ensemble, faisons la différence</p>
    
    {/* Bouton Découvrir plus */}
    <button className="hero-btn" onClick={() => navigate('/about')}>Découvrir plus</button>
    
    {/* Nouveau bouton Créer compte Donneur */}
    <button 
      className="hero-btn hero-btn-donneur" 
      onClick={() => navigate('/register-donneur')}
      style={{ marginTop: '15px', backgroundColor: '#4caf50', color: '#fff' }}
    >
      Créer compte Donneur
    </button>
  </div>
</div>


      {/* Section titre des cartes */}
      <div className="cards-section">
        <h2 className="section-title">Notre Mission</h2>
        <p className="section-description">
          Nous croyons au pouvoir de la solidarité pour transformer des vies
        </p>

        {/* 3 cartes en dessous */}
        <div className="cards-container">
          <div className="card">
            <div className="card-icon-wrapper">
              <img src={icon1} alt="Icone 1" className="card-icon" />
            </div>
            <h3 className="card-title">Illuminez une vie</h3>
            <p className="card-description">
              Chaque petit geste peut apporter un sourire à un enfant et de la joie à une famille.
            </p>
            <div className="card-footer">
              <span className="card-link" onClick={() => navigate('/about')}>En savoir plus →</span>
            </div>
          </div>

          <div className="card card-highlight">
            <div className="card-icon-wrapper">
              <img src={icon2} alt="Icone 2" className="card-icon" />
            </div>
            <h3 className="card-title">Partagez l'espoir</h3>
            <p className="card-description">
              Un simple acte de générosité peut changer le destin d'une personne et semer l'espoir.
            </p>
            <div className="card-footer">
              <span className="card-link" onClick={() => navigate('/about')}>En savoir plus →</span>
            </div>
          </div>

          <div className="card">
            <div className="card-icon-wrapper">
              <img src={icon3} alt="Icone 3" className="card-icon" />
            </div>
            <h3 className="card-title">Construisons l'avenir</h3>
            <p className="card-description">
              En soutenant ceux dans le besoin, nous créons un futur plus juste et lumineux pour tous.
            </p>
            <div className="card-footer">
              <span className="card-link" onClick={() => navigate('/about')}>En savoir plus →</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;