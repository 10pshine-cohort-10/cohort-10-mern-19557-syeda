import mongoose, {Document, Schema, Types} from "mongoose";

export interface INote extends Document {
  title: string;
  content: Record<string, unknown>;
  category?: string;
  user: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const noteSchema: Schema<INote> = new Schema<INote>(
    {
        title: {
            type: String,
            required: [true, "Title is required"],
            trim: true,
            minlength: [1, "Title must be at least 1 characters long"],
            maxlength: [100, "Title cannot exceed 100 characters"],
        },
        content: {
            type: Schema.Types.Mixed,
            required: [true, "Content is required"],
        },
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: [true, "User is required"],
            index: true,
        },
        category: {
            type: String,
            trim: true,
            enum: ["Personal", "Work", "Learning"],
            default: "Personal",
        },
    },
    {
            timestamps: true,
            minimize: false, // Prevents Mongoose from removing empty objects
    }
);
noteSchema.index({ user: 1, updatedAt: -1 });

const Note = mongoose.model<INote>("Note", noteSchema);

export default Note;