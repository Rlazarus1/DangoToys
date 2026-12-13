const Purchase = require("../models/Purchase");

exports.createPurchase = async (req, res) => {
  try {
    const { userId, toyName, price } = req.body;

    const newPurchase = new Purchase({ userId, toyName, price });
    await newPurchase.save();

    res.status(201).json({ message: "Purchase saved", purchase: newPurchase });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save purchase" });
  }
};

exports.getUserPurchases = async (req, res) => {
  try {
    const { userId } = req.params;
    const purchases = await Purchase.find({ userId }).sort({ date: -1 });
    res.json(purchases);
  } catch (err) {
    res.status(500).json({ error: "Error retrieving purchases" });
  }
};
