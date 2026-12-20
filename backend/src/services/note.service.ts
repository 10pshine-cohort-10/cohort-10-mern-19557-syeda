import mongoose from "mongoose";
import Note from "../models/note.model";

interface CreateNoteInput {
  title: string;
 content: Record<string, unknown>;
  category?: string;
}
interface UpdateNoteInput {
  title?: string;
  content?: Record<string, unknown>;
  category?: string;
}

export const createNote = async (
    data: CreateNoteInput,
    userId: string
)=> {
    const note = await Note.create({
        title: data.title,
        content: data.content,
        category: data.category,
        user: userId,
    });
    return note;
}
export const getAllNotes = async (userId: string) => {
    const notes = await Note.find({ user: userId }).sort({ updatedAt: -1 });
    return notes;
}

export const getNoteById = async (noteId: string, userId: string) => {
   if (!mongoose.Types.ObjectId.isValid(noteId)) {
       const error = new Error("Invalid note ID") as Error & { statusCode: number };
       error.statusCode = 400;
       throw error;
   }
   const note = await Note.findOne({_id: noteId, user: userId})
   if (!note){
         const error = new Error("Note not found") as Error & { statusCode: number };
         error.statusCode = 404;
         throw error;
   }
   return note;
}
export const updateNote = async (
    noteId: string,
    userId: string,
    data: UpdateNoteInput
) => {
    if (!mongoose.Types.ObjectId.isValid(noteId)) {
        const error = new Error("Invalid note ID") as Error & { statusCode: number };
        error.statusCode = 400;
        throw error;
    }
    const note = await Note.findOneAndUpdate(
        { _id: noteId, user: userId },
        { $set: data },
        { new: true, runValidators: true }
    );
    if (!note){
        const error = new Error("Note not found") as Error & { statusCode: number };
        error.statusCode = 404;
        throw error;
    }
    return note;
}
export const deleteNote = async (
    noteId: string,
    userId: string
) => {
    if (!mongoose.Types.ObjectId.isValid(noteId)) {
        const error = new Error("Invalid note ID") as Error & { statusCode: number };
        error.statusCode = 400;
        throw error;
    }
    const note = await Note.findOneAndDelete({ _id: noteId, user: userId });
    if (!note) {
        const error = new Error("Note not found") as Error & { statusCode: number };
        error.statusCode = 404;
        throw error;
    }
    return note;
}