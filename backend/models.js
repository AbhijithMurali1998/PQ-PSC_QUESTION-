import mongoose from "mongoose";
const { Schema, model } = mongoose;

export const User = model("User", new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  saved: [{ type: Schema.Types.ObjectId, ref: "Question" }],
}, { timestamps: true }));

export const Subject = model("Subject", new Schema({
  title: { type: String, required: true, unique: true },
  description: String,
}));

export const Question = model("Question", new Schema({
  subject: { type: Schema.Types.ObjectId, ref: "Subject", required: true },
  question: { type: String, required: true },
  options: [String],
  answer: { type: String, required: true },
  explanation: String,
}));
