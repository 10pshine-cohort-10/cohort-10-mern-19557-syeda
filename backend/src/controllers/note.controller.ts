import {Request, Response, NextFunction} from 'express';
import z from 'zod';
import {
    createNote as createNoteService,
    getAllNotes as getAllNotesService,
    getNoteById as getNoteByIdService,
    updateNote as updateNoteService,
    deleteNote as deleteNoteService
} from '../services/note.service';

const contentSchema = z.record(z.string(), z.unknown());

const createNoteSchema = z.object({
    title: z.string().min(1, "Title must be at least 1 character long").max(100, "Title cannot exceed 100 characters"),
    category: z.enum(["Personal", "Work", "Learning"]).optional(),
    content: contentSchema,
})
const updateNoteSchema = z.object({
    title: z.string().min(1, "Title must be at least 1 character long").max(100, "Title cannot exceed 100 characters").optional(),
    category: z.enum(["Personal", "Work", "Learning"]).optional(),
    content: contentSchema.optional(),
}).refine((data) => {
    return data.title !== undefined || data.content !== undefined || data.category !== undefined;
}, {
    message: "At least one of title, content, or category must be provided",
}
);

export const createNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) : Promise<void> => {
    try {
        const validatedData = createNoteSchema.parse(req.body);
        const userId = req.user!.id;
        const note = await createNoteService(validatedData, userId);
        res.status(201).json({success: true, message: "Note created successfully", data: note});
    } catch (error) {
        next(error);
    }
}
export const getAllNotes = async (
    req: Request,
    res: Response,  
    next: NextFunction
) : Promise<void> =>  {
    try {
        const userId = req.user!.id;
        const notes = await getAllNotesService(userId);
        res.status(200).json({success: true, message: "Notes retrieved successfully", count: notes.length, data: notes});
    } catch (error) {
        next(error);
    }           
}
export const getNoteById = async (
    req: Request,
    res: Response,
    next: NextFunction
) : Promise<void> => {
    try {
        const userId = req.user!.id;
        const noteId = req.params.id as string;
        const note = await getNoteByIdService(noteId, userId);
        res.status(200).json({success: true, message: "Note retrieved successfully", data: note});
    } catch (error) {
        next(error);
    }   
}
export const updateNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) : Promise<void> => {
    try {
        const validatedData = updateNoteSchema.parse(req.body);
        const userId = req.user!.id;
        const noteId = req.params.id as string;
        const note = await updateNoteService(noteId, userId, validatedData);
        res.status(200).json({success: true, message: "Note updated successfully", data: note});
    } catch (error) {
        next(error);
    }   
}
export const deleteNote = async (
    req: Request,
    res: Response,
    next: NextFunction
) : Promise<void> => {
    try {
        const userId = req.user!.id;
        const noteId = req.params.id as string;
        await deleteNoteService(noteId, userId);
        res.status(200).json({success: true, message: "Note deleted successfully"});
    } catch (error) {
        next(error);
    }   
}
