// frontend/lib/api.ts
import { ApiResponse, Note, NoteFormData } from "../types";

// Make sure this points to your backend
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5002/api";

export async function getNotes(): Promise<Note[]> {
  try {
    console.log("📡 Fetching notes from:", `${API_BASE}/notes`);
    const response = await fetch(`${API_BASE}/notes`);
    if (!response.ok) throw new Error("Failed to fetch notes");
    return response.json();
  } catch (error) {
    console.error("Error in getNotes:", error);
    throw error;
  }
}

export async function getNote(id: string): Promise<Note> {
  try {
    console.log("📡 Fetching note from:", `${API_BASE}/notes/${id}`);
    const response = await fetch(`${API_BASE}/notes/${id}`);
    if (!response.ok) throw new Error("Failed to fetch note");
    return response.json();
  } catch (error) {
    console.error("Error in getNote:", error);
    throw error;
  }
}

export async function createNote(data: NoteFormData): Promise<Note> {
  try {
    console.log("📡 Creating note at:", `${API_BASE}/notes`);
    const response = await fetch(`${API_BASE}/notes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to create note");
    }
    return response.json();
  } catch (error) {
    console.error("Error in createNote:", error);
    throw error;
  }
}

export async function updateNote(
  id: string,
  data: NoteFormData,
): Promise<Note> {
  try {
    console.log("📡 Updating note at:", `${API_BASE}/notes/${id}`);
    const response = await fetch(`${API_BASE}/notes/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to update note");
    }
    return response.json();
  } catch (error) {
    console.error("Error in updateNote:", error);
    throw error;
  }
}

export async function deleteNote(id: string): Promise<ApiResponse<null>> {
  try {
    console.log("📡 Deleting note at:", `${API_BASE}/notes/${id}`);
    const response = await fetch(`${API_BASE}/notes/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || "Failed to delete note");
    }
    return response.json();
  } catch (error) {
    console.error("Error in deleteNote:", error);
    throw error;
  }
}
