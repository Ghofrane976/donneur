import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AssociationsListPage.css';

const AssociationsListPage = () => {
  const [associations, setAssociations] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAssociations = async () => {
      try {
        const res = await axios.get('http://localhost:5000/associations/public');
        setAssociations(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAssociations();
  }, []);

  return (
    <div className="associations-page-container">
      <h1 className="associations-title">Liste des Associations</h1>
      {loading ? (
        <p className="loading-text">Chargement...</p>
      ) : (
        <div className="associations-horizontal-container">
          {associations.map((assoc) => (
            <div
              key={assoc.id}
              className="association-card"
              onClick={() => navigate(`/association/${assoc.id}`)}
            >
              <div className="card-header">
                <h3>{assoc.nom}</h3>
              </div>
              <div className="card-body">
                <p className="card-info">
                  <span className="icon">📧</span>
                  {assoc.email}
                </p>
                <p className="card-info">
                  <span className="icon">📞</span>
                  {assoc.telephone}
                </p>
              </div>
              <div className="card-footer">
                <span className="view-details">Voir détails →</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AssociationsListPage;