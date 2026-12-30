import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { User, Subject, Question } from "./models.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

const fail = (res, code, message) => res.status(code).json({ message });
const session = (user) => ({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" }),
  user: { name: user.name, email: user.email },
});

const auth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    fail(res, 401, "Please log in");
  }
};

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (![name, email, password].every((v) => typeof v === "string" && v.trim()))
    return fail(res, 400, "All fields are required");
  if (password.length < 6) return fail(res, 400, "Password needs at least 6 characters");
  if (await User.exists({ email: email.trim().toLowerCase() }))
    return fail(res, 409, "Email already registered");
  const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.status(201).json(session(user));
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== "string" || typeof password !== "string")
    return fail(res, 400, "Email and password are required");
  const user = await User.findOne({ email: email.trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return fail(res, 401, "Wrong email or password");
  res.json(session(user));
});

app.get("/api/subjects", async (req, res) => res.json(await Subject.find().sort("title")));

app.get("/api/questions", async (req, res) => {
  const { subject } = req.query;
  const filter = mongoose.isValidObjectId(subject) ? { subject } : {};
  res.json(await Question.find(filter));
});

app.get("/api/questions/:id", async (req, res) => {
  const q = mongoose.isValidObjectId(req.params.id) && (await Question.findById(req.params.id));
  q ? res.json(q) : fail(res, 404, "Question not found");
});

app.get("/api/saved", auth, async (req, res) => {
  const user = await User.findById(req.userId).populate("saved");
  user ? res.json(user.saved) : fail(res, 401, "Please log in");
});

app.post("/api/saved/:id", auth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id) || !(await Question.exists({ _id: req.params.id })))
    return fail(res, 404, "Question not found");
  await User.findByIdAndUpdate(req.userId, { $addToSet: { saved: req.params.id } });
  res.json({ ok: true });
});

app.delete("/api/saved/:id", auth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return fail(res, 404, "Question not found");
  await User.findByIdAndUpdate(req.userId, { $pull: { saved: req.params.id } });
  res.json({ ok: true });
});

app.use((err, req, res, next) => {
  console.error(err);
  fail(res, err.status || 500, "Something went wrong");
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT, () => console.log(`API on http://localhost:${process.env.PORT}`));
