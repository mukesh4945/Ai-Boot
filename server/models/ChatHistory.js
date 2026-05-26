import mongoose from "mongoose";

const chatHistorySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  messages: [{
    text: String,
    sender: { type: String, enum: ["user", "ai"] },
    time: String,
    timestamp: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default mongoose.model("ChatHistory", chatHistorySchema);