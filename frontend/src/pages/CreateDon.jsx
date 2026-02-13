import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './CreateDon.css'; // on utilise le même CSS que ton formulaire de demande

const CreateDon = () => {
  const { id } = useParams(); // ID du bénéficiaire
  const navigate = useNavigate();
  const [montant, setMontant] = useState('');
  const [numeroBanque, setNumeroBanque] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const token = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')).token : null;
      if (!token) return setError('Vous devez être connecté');

      const res = await axios.post(
        `http://localhost:5000/dons/create`,
        { beneficiaire_id: id, montant, numero_banque: numeroBanque },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setSuccess(res.data.message);
      setMontant('');
      setNumeroBanque('');

      // Redirection optionnelle vers le dashboard donneur
      setTimeout(() => navigate('/donneur/dashboard'), 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'enregistrement du don');
    }
  };

  return (
    <div className="create-don-container">
      <h2>Faire un don</h2>
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Montant</label>
          <input
            type="number"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
            required
            min="1"
          />
        </div>
        <div className="form-group">
          <label>Numéro bancaire</label>
          <input
            type="text"
            value={numeroBanque}
            onChange={(e) => setNumeroBanque(e.target.value)}
            required
          />
        </div>
        <button type="submit">Envoyer le don</button>
      </form>
    </div>
  );
};

export default CreateDon;
