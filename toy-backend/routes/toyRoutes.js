const express = require('express');
const { getToys, addToy, deleteToy } = require('../controllers/toyController');

const router = express.Router();

router.get('/', getToys);
router.post('/', addToy);
router.delete('/:id', deleteToy);

module.exports = router;
