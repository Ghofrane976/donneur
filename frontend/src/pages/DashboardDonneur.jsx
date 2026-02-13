import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const DashboardDonneur = () => {
  const { user } = useContext(AuthContext);
  const [mesDons, setMesDons] = useState([]);

  useEffect(() => {
    const fetchDons = async () => {
      if (!user) return;

      try {
        const res = await axios.get('http://localhost:5000/dons/mine', {
          headers: { Authorization: `Bearer ${user.token}` }
        });
        setMesDons(res.data);
      } catch (err) {
        console.error('Erreur fetch dons', err);
      }
    };

    fetchDons();
  }, [user]);

  if (!user) return <p>Chargement...</p>;

  return (
    <div>
      <h1>Bienvenue, {user.nom} !</h1>
      <h2>Mon tableau de bord Donneur</h2>

      {mesDons.length === 0 ? (
        <p>Vous n'avez encore fait aucun don.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Bénéficiaire</th>
              <th>Montant</th>
              <th>Date du don</th>
            </tr>
          </thead>
          <tbody>
            {mesDons.map(don => (
              <tr key={don.id}>
                <td>{don.beneficiaire_nom} {don.beneficiaire_prenom}</td>
                <td>{don.montant} DT</td>
                <td>{new Date(don.date_don).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DashboardDonneur;
