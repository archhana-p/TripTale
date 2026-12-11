const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema({
  author: { type: String, required: true },
  location: { type: String, required: true },
  photoUrl: { type: String, required: true },
  experience: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', PostSchema);
