const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
    analysisId: { type: mongoose.Schema.Types.ObjectId, ref: 'Analysis' },
    text: String,
    confidence: Number,
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Recommendation', recommendationSchema);
