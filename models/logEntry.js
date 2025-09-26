const mongoose = require('mongoose');
module.exports = mongoose.model('LogEntry', new mongoose.Schema({
    time: Date,
    eventType: String,      // 'sensor', 'hvac_command'
    data: mongoose.Schema.Types.Mixed
}));
