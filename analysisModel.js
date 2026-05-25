const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
    logId: { type: mongoose.Schema.Types.ObjectId, ref: 'Log' },
    summary: String,
    severity: String,
    category: String,
    suggestions: [String],
    createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Analysis', analysisSchema);
