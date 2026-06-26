import express from "express";
import {
  createNote,
  deleteNote,
  getAllNotes,
  updatNote,
  getNoteById,
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);

router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updatNote);

router.delete("/:id", deleteNote);

// router.post("/", (req, res) => {});
export default router;
