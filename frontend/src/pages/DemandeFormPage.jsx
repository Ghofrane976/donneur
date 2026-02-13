import { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import './DemandeFormPage.css';
import demandeImg from '../assets/ajoutdemande.jpg';

const DemandeFormPage = () => {
  const [formData, setFormData] = useState({
    nom_association: '',
    email: '',
    telephone: '',
    adresse: '',
    responsable: '',
    doc_statut: null,
    doc_autorisation: null,
    doc_registre: null,
    doc_cin: null
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) {
      setFormData({ ...formData, [name]: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key]) data.append(key, formData[key]);
      });

      const res = await axios.post('http://localhost:5000/demandes', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      Swal.fire({
        icon: 'success',
        title: 'Succès',
        text: res.data.message,
        timer: 2500,
        showConfirmButton: false
      });

      setFormData({
        nom_association: '',
        email: '',
        telephone: '',
        adresse: '',
        responsable: '',
        doc_statut: null,
        doc_autorisation: null,
        doc_registre: null,
        doc_cin: null
      });

      // Reset file inputs
      e.target.reset();

    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: err.response?.data?.message || 'Erreur serveur',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="demande-page-container">
      <h1 className="demande-title">Ajouter une demande</h1>
      
      <div className="demande-content-wrapper">
        {/* Image Section */}
        <div className="demande-image-section">
          <img 
            src={demandeImg}
            alt="Ajouter une demande" 
            className="demande-image"
          />
          <div className="image-overlay">
            <h2>Rejoignez-nous !</h2>
            <p>Votre association mérite d'être reconnue</p>
          </div>
        </div>

        {/* Form Section */}
        <div className="demande-form-section">
          <form onSubmit={handleSubmit} className="demande-form">
            <div className="form-group">
              <label htmlFor="nom_association">
                <span className="icon">🏢</span> Nom de l'association
              </label>
              <input 
                type="text" 
                id="nom_association"
                name="nom_association" 
                placeholder="Entrez le nom de l'association" 
                value={formData.nom_association} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                <span className="icon">📧</span> Email
              </label>
              <input 
                type="email" 
                id="email"
                name="email" 
                placeholder="exemple@email.com" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="telephone">
                <span className="icon">📞</span> Téléphone
              </label>
              <input 
                type="text" 
                id="telephone"
                name="telephone" 
                placeholder="+212 6XX XXX XXX" 
                value={formData.telephone} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="adresse">
                <span className="icon">📍</span> Adresse
              </label>
              <textarea 
                id="adresse"
                name="adresse" 
                placeholder="Adresse complète de l'association" 
                value={formData.adresse} 
                onChange={handleChange} 
                rows="3"
                required 
              />
            </div>

            <div className="form-group">
              <label htmlFor="responsable">
                <span className="icon">👤</span> Responsable
              </label>
              <input 
                type="text" 
                id="responsable"
                name="responsable" 
                placeholder="Nom du responsable" 
                value={formData.responsable} 
                onChange={handleChange} 
                required 
              />
            </div>

            <div className="documents-section">
              <h3 className="documents-title">📄 Documents requis</h3>
              
              <div className="form-group file-group">
                <label htmlFor="doc_statut">Document Statut</label>
                <input 
                  type="file" 
                  id="doc_statut"
                  name="doc_statut" 
                  onChange={handleChange} 
                  accept=".pdf,.doc,.docx"
                  required 
                />
              </div>

              <div className="form-group file-group">
                <label htmlFor="doc_autorisation">Document Autorisation</label>
                <input 
                  type="file" 
                  id="doc_autorisation"
                  name="doc_autorisation" 
                  onChange={handleChange} 
                  accept=".pdf,.doc,.docx"
                  required 
                />
              </div>

              <div className="form-group file-group">
                <label htmlFor="doc_registre">Document Registre</label>
                <input 
                  type="file" 
                  id="doc_registre"
                  name="doc_registre" 
                  onChange={handleChange} 
                  accept=".pdf,.doc,.docx"
                  required 
                />
              </div>

              <div className="form-group file-group">
                <label htmlFor="doc_cin">Document CIN</label>
                <input 
                  type="file" 
                  id="doc_cin"
                  name="doc_cin" 
                  onChange={handleChange} 
                  accept=".pdf,.doc,.docx,image/*"
                  required 
                />
              </div>
            </div>

            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span> Envoi en cours...
                </>
              ) : (
                <>
                  <span>✉️</span> Envoyer la demande
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default DemandeFormPage;