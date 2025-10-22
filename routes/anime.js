const express = require('express');
const router = express.Router();
const Anime = require('../models/Anime');

// Get all anime
router.get('/', async (req, res) => {
  try {
    const animes = await Anime.find();
    res.json(animes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new anime
router.post('/', async (req, res) => {
  const anime = new Anime(req.body);
  try {
    const newAnime = await anime.save();
    res.status(201).json(newAnime);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update anime
router.put('/:id', async (req, res) => {
  try {
    const updatedAnime = await Anime.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedAnime);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete anime
router.delete('/:id', async (req, res) => {
  try {
    await Anime.findByIdAndDelete(req.params.id);
    res.json({ message: 'Anime deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
