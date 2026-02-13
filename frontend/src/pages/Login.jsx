import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import loginImage from '../assets/login.jpg';
import './Login.css';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [mot_de_passe, setMotDePasse] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 🔹 On garde le login existant pour admin / avocat / association
      const res = await axios.post('http://localhost:5000/admin/login', { email, mot_de_passe });
      const { token, role, association } = res.data;

      if (role === 'association') {
        // 🔹 Login pour les associations (inchangé)
        login({
          token,
          role,
          id: association.id,
          nom: association.nom,
          email: association.email
        });
        navigate('/association/dashboard');
      } else if (role === 'donneur') {
        // 🔹 Login pour donneur (nouveau)
        login({
          token,
          role,
          email
        });
        navigate('/dashboard-donneur');
      } else {
        // 🔹 Login pour admin et avocat (inchangé)
        login({ token, role, email });
        navigate(role === 'admin' ? '/admin/dashboard' : '/avocat/dashboard');
      }

    } catch (err) {
      setError(err.response?.data?.message || 'Erreur login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page-container">
      <div className="login-content-wrapper">

        {/* Image Section */}
        <div className="login-image-section">
          <img src={loginImage} alt="Login" className="login-image" />
          <div className="login-image-overlay">
            <h1>Bienvenue</h1>
            <p>Connectez-vous pour accéder à votre espace</p>
          </div>
        </div>

        {/* Form Section */}
        <div className="login-form-section">
          <div className="login-form-container">
            <div className="login-header">
              <div className="login-icon">🔐</div>
              <h2>Connexion</h2>
              <p>Entrez vos identifiants pour continuer</p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <label htmlFor="email">📧 Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="votreemail@exemple.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">🔒 Mot de passe</label>
                <input
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  value={mot_de_passe}
                  onChange={e => setMotDePasse(e.target.value)}
                  required
                />
              </div>

              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {error}
                </div>
              )}

              <button type="submit" className="login-btn" disabled={loading}>
                {loading ? 'Connexion...' : 'Se connecter'}
              </button>
            </form>

            <div className="login-footer">
              <p>Vous n'avez pas de compte ?</p>
              <a href="/demande" className="register-link">Créer une demande</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
