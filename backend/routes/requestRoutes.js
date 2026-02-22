import express from "express";
import Request from "../models/Request.js";
import { protect, adminOnly } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, async (req,res)=>{
  const request = await Request.create({...req.body, requestedBy:req.user._id});
  res.json(request);
});

router.get("/", protect, adminOnly, async (req,res)=>{
  const requests = await Request.find().populate("requestedBy","name").populate("asset","name");
  res.json(requests);
});

router.put("/:id/approve", protect, adminOnly, async (req,res)=>{
  const reqDoc = await Request.findById(req.params.id);
  if(!reqDoc) return res.status(404).json({message:"Not found"});
  reqDoc.status = "approved";
  await reqDoc.save();
  res.json(reqDoc);
});

router.put("/:id/reject", protect, adminOnly, async (req,res)=>{
  const reqDoc = await Request.findById(req.params.id);
  if(!reqDoc) return res.status(404).json({message:"Not found"});
  reqDoc.status = "rejected";
  await reqDoc.save();
  res.json(reqDoc);
});

router.get("/my", protect, async (req, res) => {
  try {
    const requests = await Request.find({ requestedBy: req.user._id })
      .populate("asset", "name");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;