const mongoose = require('mongoose');

const logSchema = new mongoose.Schema(
    {
        endpoint: {
            type: String,
            required: true,
            trim: true,
        },
        status: {
            type: Number,
            required: true,
            min: 0,
        },
        latency: {
            type: Number,
            required: true,
            min: 0,
        },
        error: {
            type: String,
            trim: true,
            default: null,
        },
        severity: {
            type: String,
            enum: ['critical', 'warning', 'info'],
            required: true,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Log', logSchema);
