// components/NoteForm.tsx
"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Save, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { NoteFormData } from "@/app/types";
import { createNote, deleteNote, updateNote } from "@/app/lib/api";

interface NoteFormProps {
  initialData?: NoteFormData;
  isEditing: boolean;
  noteId?: string;
}

export default function NoteForm({
  initialData,
  isEditing,
  noteId,
}: NoteFormProps) {
  const router = useRouter();
  const [formData, setFormData] = useState<NoteFormData>({
    title: initialData?.title || "",
    content: initialData?.content || "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const toastId = toast.loading(
      isEditing ? "Updating note..." : "Creating note...",
    );

    try {
      setLoading(true);

      if (isEditing && noteId) {
        await updateNote(noteId, formData);
        toast.success("Note updated successfully!", { id: toastId });
      } else {
        await createNote(formData);
        toast.success("Note created successfully!", { id: toastId });
      }

      router.push("/");
      router.refresh();
    } catch (err) {
      toast.error(
        isEditing ? "Failed to update note" : "Failed to create note",
        {
          id: toastId,
        },
      );
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this note?")) return;

    const toastId = toast.loading("Deleting note...");

    try {
      setLoading(true);
      if (noteId) {
        await deleteNote(noteId);
        toast.success("Note deleted successfully!", { id: toastId });
      }
      router.push("/");
      router.refresh();
    } catch (err) {
      toast.error("Failed to delete note", { id: toastId });
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Title
        </label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter note title..."
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white"
          required
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Content
        </label>
        <textarea
          name="content"
          value={formData.content}
          onChange={handleChange}
          placeholder="Write your note content..."
          rows={12}
          className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white resize-none"
          required
          disabled={loading}
        />
      </div>

      <div className="flex justify-end gap-4">
        <button
          type="button"
          onClick={() => router.push("/")}
          className="px-6 py-2 border cursor-pointer border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
          disabled={loading}
        >
          Cancel
        </button>
        {isEditing && (
          <button
            type="button"
            onClick={handleDelete}
            className="px-6 py-2 border cursor-pointer border-red-300 dark:border-red-700 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-2 disabled:opacity-50"
            disabled={loading}
          >
            <Trash2 size={18} />
            Delete
          </button>
        )}
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-blue-600 cursor-pointer hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Save size={18} />
          {loading ?
            "Saving..."
          : isEditing ?
            "Update"
          : "Create"}
        </button>
      </div>
    </form>
  );
}
