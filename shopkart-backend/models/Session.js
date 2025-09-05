import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  token: { type: String, required: true },
  createdAt: { type: Date, default: Date.now, expires: "1d" }
});

const Session = mongoose.model("Session", sessionSchema);
export default Session;
