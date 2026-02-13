import express from 'express';
import db from '../db.js';
import { verifyToken } from '../middleware/auth.js';

const router = express.Router();

// ➕ Faire un don
router.post('/create', verifyToken, async (req, res) => {
  try {
    const { id: donneur_id, role } = req.user;
    const { beneficiaire_id, montant, numero_banque } = req.body;

    if (role !== 'donneur') return res.status(403).json({ message: 'Accès refusé' });
    if (!beneficiaire_id || !montant || !numero_banque)
      return res.status(400).json({ message: 'Tous les champs sont obligatoires' });

    // Vérifier bénéficiaire
    const [benefRows] = await db.execute('SELECT * FROM beneficiaires WHERE id = ?', [beneficiaire_id]);
    if (benefRows.length === 0) return res.status(404).json({ message: 'Bénéficiaire introuvable' });

    const beneficiaire = benefRows[0];

    // Vérifier montant restant
    if (montant > beneficiaire.montant_restant) {
      return res.status(400).json({
        message: `Le montant ne peut pas dépasser le montant restant à collecter (${beneficiaire.montant_restant})`
      });
    }

    // Insérer le don
    const [donResult] = await db.execute(
      'INSERT INTO dons (donneur_id, beneficiaire_id, montant, numero_banque) VALUES (?, ?, ?, ?)',
      [donneur_id, beneficiaire_id, montant, numero_banque]
    );

    // Mettre à jour le montant restant du bénéficiaire
    const nouveauMontantRestant = beneficiaire.montant_restant - montant;
    await db.execute(
      'UPDATE beneficiaires SET montant_restant = ? WHERE id = ?',
      [nouveauMontantRestant, beneficiaire_id]
    );

    // 🔹 Notification pour l'association
    await db.execute(
      `INSERT INTO notification (beneficiaire_id, association_id, type, message, is_read, created_at, updated_at)
       VALUES (?, ?, 'don_recu', ?, 0, NOW(), NOW())`,
      [
        beneficiaire_id,
        beneficiaire.association_id,
        `Le bénéficiaire "${beneficiaire.nom} ${beneficiaire.prenom}" a reçu un don de ${montant} DT`
      ]
    );

    res.status(201).json({
      message: 'Don enregistré avec succès',
      montant,
      nouveauMontantRestant
    });

  } catch (err) {
    console.error('[POST /dons/create] erreur', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

// 📄 Historique dons du donneur connecté
router.get('/mine', verifyToken, async (req, res) => {
  try {
    const { id: donneur_id, role } = req.user;
    if (role !== 'donneur') return res.status(403).json({ message: 'Accès refusé' });

    const [rows] = await db.execute(`
      SELECT d.id, d.montant, d.numero_banque, d.date_don,
             b.nom AS beneficiaire_nom, b.prenom AS beneficiaire_prenom,
             b.montant_a_collecter, b.montant_restant
      FROM dons d
      JOIN beneficiaires b ON d.beneficiaire_id = b.id
      WHERE d.donneur_id = ?
      ORDER BY d.date_don DESC
    `, [donneur_id]);

    res.json(rows);
  } catch (err) {
    console.error('[GET /dons/mine] erreur', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
});

export default router;
