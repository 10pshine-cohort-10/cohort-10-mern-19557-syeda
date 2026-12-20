import { Router } from "express";
import {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
} from "../controllers/note.controller";
import authenticate from "../middleware/auth.middleware";

const router = Router();

// All note routes require authentication
router.use(authenticate);

// Create a note
router.post("/", createNote);

// Get all notes
router.get("/", getAllNotes);

// Get a single note
router.get("/:id", getNoteById);

// Update a note
router.put("/:id", updateNote);

// Delete a note
router.delete("/:id", deleteNote);

export default router;
