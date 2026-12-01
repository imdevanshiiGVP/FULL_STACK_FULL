import mongoose from 'mongoose';

// Schema rules keep invalid movie data out of the persistent database.
const movieSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true },
  genre: { type: String, required: true, trim: true },
  language: { type: String, default: 'English', trim: true },
  duration: { type: Number, required: true, min: 1 },
  rating: { type: Number, required: true, min: 0, max: 10 },
  releaseDate: { type: Date },
  posterUrl: { type: String, default: '' },
  showTimes: { type: [String], default: [] },
  ticketPrice: { type: Number, required: true, min: 0 },
}, { timestamps: true });

export default mongoose.model('Movie', movieSchema);
