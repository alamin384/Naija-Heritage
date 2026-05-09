const mongoose = require('mongoose');

const aiCacheSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    payload: { type: mongoose.Schema.Types.Mixed, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.models.AiCache || mongoose.model('AiCache', aiCacheSchema);
