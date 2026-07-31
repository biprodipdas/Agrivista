const pool = require("../config/db"); 


const sendNegotiationOffer = async (req, res) => {
  try {
    const {
      product_id,
      farmer_id,
      original_price,
      proposed_price,
      quantity,
      message,
    } = req.body;

    const query = `
      INSERT INTO negotiations 
      (product_id, farmer_id, buyer_id, original_price, proposed_price, quantity, message)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING *
    `;

    const values = [
      product_id,
      farmer_id,
      req.user.id, 
      original_price,
      proposed_price,
      quantity || 1,
      message,
    ];

    const result = await pool.query(query, values);

    res.status(201).json({
      success: true,
      message: "Negotiation offer sent successfully!",
      negotiation: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const fetchBuyerNegotiations = async (req, res) => {
  try {
    const query = `
      SELECT n.*, p.name as product_name, u.name as farmer_name 
      FROM negotiations n
      JOIN products p ON n.product_id = p.id
      JOIN users u ON n.farmer_id = u.id
      WHERE n.buyer_id = $1
      ORDER BY n.created_at DESC
    `;
    const result = await pool.query(query, [req.user.id]);

    res.status(200).json({
      success: true,
      negotiations: result.rows,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const fetchFarmerNegotiations = async (req, res) => {
  try {
    const query = `
      SELECT n.*, p.name as product_name, u.name as buyer_name, u.phone as buyer_phone
      FROM negotiations n
      JOIN products p ON n.product_id = p.id
      JOIN users u ON n.buyer_id = u.id
      WHERE n.farmer_id = $1
      ORDER BY n.created_at DESC
    `;
    const result = await pool.query(query, [req.user.id]);

    res.status(200).json({
      success: true,
      negotiations: result.rows,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


const updateNegotiationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'Accepted' or 'Rejected'

    const query = `
      UPDATE negotiations 
      SET status = $1 
      WHERE id = $2 AND farmer_id = $3 
      RETURNING *
    `;
    const result = await pool.query(query, [status, id, req.user.id]);

    res.status(200).json({
      success: true,
      message: `Negotiation offer ${status.toLowerCase()} successfully!`,
      negotiation: result.rows[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  sendNegotiationOffer,
  fetchBuyerNegotiations,
  fetchFarmerNegotiations,
  updateNegotiationStatus,
};