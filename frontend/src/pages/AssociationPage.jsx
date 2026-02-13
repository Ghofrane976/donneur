import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './AssociationPage.css';

const AssociationPage = () => {
  const { id } = useParams();
  const [beneficiaires, setBeneficiaires] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBeneficiaires = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/beneficiaires/public/${id}`);
        setBeneficiaires(res.data);
      } catch (err) {
        console.error('Erreur récupération bénéficiaires:', err);
        setBeneficiaires([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBeneficiaires();
  }, [id]);

  return (
    <div className="association-page-container">
      <div className="page-header">
        <h1 className="page-title">Bénéficiaires approuvés</h1>
        <p className="page-subtitle">
          Découvrez les personnes que nous soutenons
        </p>
      </div>

      {loading ? (
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Chargement des bénéficiaires...</p>
        </div>
      ) : beneficiaires.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <h2>Aucun bénéficiaire trouvé</h2>
          <p>Aucun bénéficiaire approuvé pour cette association</p>
        </div>
      ) : (
        <div className="beneficiaires-grid">
          {beneficiaires.map((b) => (
            <div key={b.id} className="beneficiaire-card">
              {/* ===== HEADER ===== */}
              <div className="card-header-section">
                <div className="avatar-circle">
                  {b.nom.charAt(0)}{b.prenom.charAt(0)}
                </div>
                <h3 className="beneficiaire-name">{b.nom} {b.prenom}</h3>
              </div>

              {/* ===== BODY ===== */}
              <div className="card-body-section">
                <div className="info-row">
                  <span className="info-icon">🆔</span>
                  <div className="info-content">
                    <span className="info-label">CIN</span>
                    <span className="info-value">{b.cin || '-'}</span>
                  </div>
                </div>

                <div className="info-row">
                  <span className="info-icon">🎂</span>
                  <div className="info-content">
                    <span className="info-label">Date de naissance</span>
                    <span className="info-value">{b.date_naissance ? b.date_naissance.split('T')[0] : '-'}</span>
                  </div>
                </div>

                <div className="info-row">
                  <span className="info-icon">👤</span>
                  <div className="info-content">
                    <span className="info-label">Genre</span>
                    <span className="info-value">{b.genre || '-'}</span>
                  </div>
                </div>

                <div className="info-row">
                  <span className="info-icon">📞</span>
                  <div className="info-content">
                    <span className="info-label">Téléphone</span>
                    <span className="info-value">{b.telephone || '-'}</span>
                  </div>
                </div>

                <div className="info-row">
                  <span className="info-icon">📍</span>
                  <div className="info-content">
                    <span className="info-label">Adresse</span>
                    <span className="info-value">{b.adresse || '-'}</span>
                  </div>
                </div>

                <div className="info-row">
                  <span className="info-icon">👨‍👩‍👧‍👦</span>
                  <div className="info-content">
                    <span className="info-label">Situation familiale</span>
                    <span className="info-value">{b.situation_familiale || '-'}</span>
                  </div>
                </div>

                <div className="info-row description-row">
                  <span className="info-icon">📝</span>
                  <div className="info-content">
                    <span className="info-label">Description</span>
                    <span className="info-value description-text">{b.description || '-'}</span>
                  </div>
                </div>

                {/* Montant à collecter */}
                <div className="info-row montant-row">
                  <span className="info-icon">💰</span>
                  <div className="info-content">
                    <span className="info-label">Montant à collecter</span>
                    <span className="info-value montant-value">
                      {b.montant_a_collecter ? `${b.montant_a_collecter} DT` : '-'}
                    </span>
                  </div>
                </div>

                {/* Montant restant */}
                <div className="info-row montant-restant-row">
                  <span className="info-icon">📉</span>
                  <div className="info-content">
                    <span className="info-label">Montant restant</span>
                    <span className="info-value montant-value">
                      {b.montant_restant !== null && b.montant_restant !== undefined
                        ? `${b.montant_restant} DT`
                        : '-'}
                    </span>
                  </div>
                </div>
              </div>

              {/* ===== FOOTER ===== */}
              <div className="card-footer-section">
                <button className="contact-btn">
                  <span>📧</span> Contacter
                </button>

                <button
                  className="contact-btn"
                  onClick={() => window.location.href = `/don/${b.id}`}
                >
                  <span>💸</span> Faire un don
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AssociationPage;
