const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
    name: String,
    type: String,
    severity: String,
    triggeredAt: Date,
    status: { type: String, default: 'active' },
    metadata: mongoose.Schema.Types.Mixed,
});

module.exports = mongoose.model('Alert', alertSchema);
