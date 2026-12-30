import "dotenv/config";
import mongoose from "mongoose";
import { Subject, Question } from "./models.js";

const data = [
  ["Indian Constitution", "Constitution and polity", "Who is known as the Father of the Indian Constitution?",
    ["A. Mahatma Gandhi", "B. Jawaharlal Nehru", "C. B. R. Ambedkar", "D. Rajendra Prasad"], 2,
    "Dr. B. R. Ambedkar was the Chairman of the Drafting Committee."],
  ["Geography", "Indian and world geography", "Which river is the longest in India?",
    ["A. Yamuna", "B. Brahmaputra", "C. Ganga", "D. Godavari"], 2,
    "The Ganga is the longest river in India, flowing over 2,500 km."],
  ["Kerala History", "History and formation of Kerala", "Kerala was formed as a state in which year?",
    ["A. 1947", "B. 1950", "C. 1956", "D. 1961"], 2,
    "Kerala was formed on November 1, 1956, under the States Reorganisation Act."],
];

await mongoose.connect(process.env.MONGO_URI);
for (const [title, description, question, options, i, explanation] of data) {
  const subject = await Subject.findOneAndUpdate({ title }, { description }, { upsert: true, new: true });
  await Question.updateOne({ question }, { subject: subject._id, options, answer: options[i], explanation }, { upsert: true });
}
console.log("Sample data added");
await mongoose.disconnect();
