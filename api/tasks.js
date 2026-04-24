import express from "express";
import { createTask, getTaskById, getTasks } from "#queries/tasks";
import requireUser from "#middleware/requireUser";

const router = express.Router();

router.use(requireUser);

router.get("/", async (req, res, next) => {
  try {
    const tasks = await getTasks();
    const myTasks = tasks.filter((o) => o.user_id === req.user.id);
    res.send(myTasks);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const { title, done } = req.body;
    if (!title) return res.status(400).send("Missing title");

    const task = await createTask(title, done, req.user.id);
    res.status(201).send(task);
  } catch (error) {
    next(error);
  }
});

router.param("id", async (req, res, next, id) => {
  try {
    const task = await getTaskById(id);
    if (!task) return res.status(404).send("Task not found.");

    if (task.user_id !== req.user.id) {
      return res.status(403).send("You do not own this task.");
    }

    req.task = task;
    next();
  } catch (error) {
    next(error);
  }
});

router.get("/:id", (req, res) => {
  res.send(req.task);
});

router.put("/:id", async (req, res, next) => {
  try {
    res.send({ ...req.task, ...req.body });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    // Logic for deleting
    res.sendStatus(204);
  } catch (error) {
    next(error);
  }
});

export default router;
