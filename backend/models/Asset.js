import mongoose from "mongoose";

const assetSchema = new mongoose.Schema({
  name: {type: String, required: true},
  description: String,
  assignedTo: {type: mongoose.Schema.Types.ObjectId, ref: "User"}
});

const Asset = mongoose.model("Asset", assetSchema);
export default Asset;