const Toy = require('../models/Toy');

// GET all toys
const getToys = async (req, res) => {
  try {
    const toys = await Toy.find();
    console.log("Fetched toys:", toys);
    res.json(toys);
  } catch (err) {
    console.error("Error fetching toys:", err);
    res.status(500).json({ error: 'Failed to fetch toys' });
  }
};

// POST a new toy
const addToy = async (req, res) => {
  try {
    const newToy = new Toy(req.body);
    await newToy.save();
    res.status(201).json(newToy);
  } catch (err) {
    console.error("Error adding toy:", err);
    res.status(500).json({ error: 'Failed to add toy' });
  }
};

// DELETE a toy by ID
const deleteToy = async (req, res) => {
  try {
    await Toy.findByIdAndDelete(req.params.id);
    res.json({ message: 'Toy deleted successfully' });
  } catch (err) {
    console.error("Error deleting toy:", err);
    res.status(500).json({ error: 'Failed to delete toy' });
  }
};

module.exports = {
  getToys,
  addToy,
  deleteToy,
};
