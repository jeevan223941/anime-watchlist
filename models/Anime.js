const mongoose = require('mongoose');

const AnimeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  episodes: { type: Number, required: true },
  status: { type: String, enum: ['Watching', 'Completed', 'Plan to Watch'], default: 'Plan to Watch' }
});

module.exports = mongoose.model('Anime', AnimeSchema);
