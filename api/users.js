import express from "express";
import { createUser, getUserByUsername } from "#queries/users";
import requireBody from "#middleware/requireBody";
import { createToken } from "#utils/jwt";
import bcrypt from "bcrypt";

const router = express.Router();
const SALT_ROUNDS = 10;

router.post(
  "/register",
  requireBody(["username", "password"]),
  async (req, res, next) => {
    try {
      const { username, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
      const user = await createUser(username, hashedPassword);
      const token = createToken({ id: user.id });
      res.status(201).send(token);
    } catch (error) {
      next(error);
    }
  },
);

router.post(
  "/login",
  requireBody(["username", "password"]),
  async (req, res, next) => {
    const { username, password } = req.body;
    try {
      const user = await getUserByUsername(username);

      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).send("Invalid credentials.");
      }

      const token = createToken({ id: user.id });
      res.send(token);
    } catch (error) {
      next(error);
    }
  },
);

export default router;
