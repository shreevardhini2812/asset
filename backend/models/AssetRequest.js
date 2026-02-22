import mongoose from "mongoose";

const requestSchema = new mongoose.Schema({
  asset: {type: mongoose.Schema.Types.ObjectId, ref: "Asset"},
  employee: {type: mongoose.Schema.Types.ObjectId, ref: "User"},
  status: {type: String, default: "pending" }
});

export default mongoose.model("AssetRequest", requestSchema);