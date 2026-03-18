export interface Note {
    _id: string;
    title: string;
    content: string;
    user: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateNotePayload {
    title: string;
    content: string;
}

export interface UpdateNotePayload {
    title?: string;
    content?: string;
}
