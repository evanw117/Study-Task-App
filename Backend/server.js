import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bodyParser from "body-parser";

const app = express();
const port = 4000;

app.use(cors());
app.use(bodyParser.json());


mongoose
  .connect("mongodb+srv://admin:admin@cluster0.qxa1s2a.mongodb.net/studyplanner")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));


const taskSchema = new mongoose.Schema({
  title: String,
  module: String,
  dueDate: String,
  priority: String,
  completed: { type: Boolean, default: false }
});

const taskModel = mongoose.model("Task", taskSchema);


app.get("/api/tasks", async (req, res) => {
  const tasks = await taskModel.find();
  res.json(tasks);
});


app.get("/api/tasks/:id", async (req, res) => {
  const task = await taskModel.findById(req.params.id);
  res.json(task);
});


app.post("/api/tasks", async (req, res) => {
  const task = new taskModel(req.body);
  await task.save();
  res.status(201).json(task);
});


app.put("/api/tasks/:id", async (req, res) => {
  const updated = await taskModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});


app.put("/api/tasks/:id/complete", async (req, res) => {
  const updated = await taskModel.findByIdAndUpdate(
    req.params.id,
    { completed: true },
    { new: true }
  );
  res.json(updated);
});


app.delete("/api/tasks/:id", async (req, res) => {
  await taskModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Task deleted" });
});

app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
