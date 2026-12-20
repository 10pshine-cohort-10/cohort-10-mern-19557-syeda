import api from "@/services/api";

export interface NoteContent {
    type: "doc";
    content: Array<{
        type: "paragraph";
        content: Array<{
            type: "text";
            text: string;
        }>
    }>
}
export interface ApiNote {
  _id: string;
  title: string;
  content: Record<string, unknown>;
  category: "Personal" | "Work" | "Learning";
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  count?: number;
  data: T;
}


export interface CreateNoteData {
  title: string;
  content: NoteContent;
  category: "Personal" | "Work" | "Learning";
}

export type UpdateNoteData = Partial<CreateNoteData>;


export const createNoteContent = (text: string): NoteContent => ({
  type: "doc",
  content: [
    {
      type: "paragraph",
      content: [
        {
          type: "text",
          text,
        },
      ],
    },
  ],
});


// Convert backend document content into plain text for the Dashboard.
export const extractNoteText = (
  content: Record<string, unknown>
): string => {
  if (typeof content.text === "string") {
    return content.text;
  }

  if (Array.isArray(content.content)) {
    return content.content
      .map((item) => {
        if (typeof item === "object" && item !== null) {
          return extractNoteText(item as Record<string, unknown>);
        }

        return "";
      })
      .filter(Boolean)
      .join("");
  }

  return "";
};

export const getNotes = async (): Promise<ApiNote[]> => {
  const response = await api.get<ApiResponse<ApiNote[]>>("/notes");
  return response.data.data;
};

// GET one note
export const getNoteById = async (id: string): Promise<ApiNote> => {
  const response = await api.get<ApiResponse<ApiNote>>(`/notes/${id}`);
  return response.data.data;
};

export const createNote = async (noteData : CreateNoteData): Promise<ApiNote> => {
    const response = await api.post<ApiResponse<ApiNote>>(
        "/notes",
        noteData
    );
    return response.data.data;
}

export const updateNote = async (id: string, noteData: UpdateNoteData): Promise<ApiNote> => {
    const response = await api.put<ApiResponse<ApiNote>>(
        `/notes/${id}`,
        noteData
    );
    return response.data.data;
}

export const deleteNote = async (id: string): Promise<void> => {
   await api.delete(`/notes/${id}`)
}