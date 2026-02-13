import './AboutUs.css';

const AboutUs = () => {
  return (
    <div className="about-page-container">
      {/* Hero Section */}
      <div className="about-hero">
        <h1 className="about-hero-title">À Propos de Nous</h1>
        <p className="about-hero-subtitle">Découvrez notre mission et nos valeurs</p>
      </div>

      {/* Main Content */}
      <div className="about-content">
        {/* Notre Plateforme */}
        <section className="about-section">
          <div className="section-icon">🌟</div>
          <h2 className="section-title">Notre Plateforme</h2>
          <p className="section-text">
            Notre plateforme est dédiée à la mise en relation des associations caritatives avec les personnes dans le besoin. 
            Nous facilitons la gestion des bénéficiaires, la transparence des actions et l'engagement solidaire. 
            Notre objectif est de créer un pont entre ceux qui veulent aider et ceux qui ont besoin d'aide, 
            tout en garantissant une gestion professionnelle et sécurisée.
          </p>
        </section>

        {/* Notre Mission */}
        <section className="about-section mission-section">
          <div className="section-icon">🎯</div>
          <h2 className="section-title">Notre Mission</h2>
          <div className="mission-grid">
            <div className="mission-card">
              <div className="mission-number">01</div>
              <h3>Transparence</h3>
              <p>Assurer une gestion transparente des demandes et des bénéficiaires</p>
            </div>
            <div className="mission-card">
              <div className="mission-number">02</div>
              <h3>Solidarité</h3>
              <p>Encourager l'entraide et la solidarité entre les membres de la communauté</p>
            </div>
            <div className="mission-card">
              <div className="mission-number">03</div>
              <h3>Efficacité</h3>
              <p>Optimiser la gestion des associations pour un impact maximal</p>
            </div>
            <div className="mission-card">
              <div className="mission-number">04</div>
              <h3>Accessibilité</h3>
              <p>Rendre l'aide accessible à tous ceux qui en ont besoin</p>
            </div>
          </div>
        </section>

        {/* Nos Associations */}
        <section className="about-section associations-section">
          <div className="section-icon">🤝</div>
          <h2 className="section-title">Nos Associations Partenaires</h2>
          <p className="section-text">
            Nous travaillons avec des associations vérifiées et engagées dans l'aide humanitaire, 
            l'assistance sociale et le soutien aux familles en difficulté. Chaque association est 
            soigneusement sélectionnée pour garantir la qualité et l'intégrité de nos services.
          </p>
          <div className="stats-container">
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Associations</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Bénéficiaires</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">1000+</div>
              <div className="stat-label">Familles aidées</div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="about-section contact-section">
          <div className="section-icon">📞</div>
          <h2 className="section-title">Contactez-nous</h2>
          <p className="section-text">
            N'hésitez pas à nous contacter pour toute question ou demande d'information.
          </p>
          
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">📧</div>
              <h3>Email</h3>
              <a href="mailto:contact@plateforme-solidaire.tn" className="contact-link">
                donactcontact@gmail.com
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-icon">📱</div>
              <h3>Téléphone</h3>
              <a href="tel:+21612345678" className="contact-link">
                +216 92 345 678
              </a>
            </div>

            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3>Adresse</h3>
              <p className="contact-info">
                123 Avenue de la Liberté<br />
                Tunis 1000, Tunisie
              </p>
            </div>
          </div>

          {/* Social Media */}
          <div className="social-section">
            <h3 className="social-title">Suivez-nous</h3>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-btn facebook">
                <span className="social-icon">📘</span>
                <span>Facebook</span>
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-btn instagram">
                <span className="social-icon">📷</span>
                <span>Instagram</span>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-btn twitter">
                <span className="social-icon">🐦</span>
                <span>Twitter</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn linkedin">
                <span className="social-icon">💼</span>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUs;