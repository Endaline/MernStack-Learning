"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Edit, Trash2, Calendar } from "lucide-react";
import toast from "react-hot-toast";
import { Note } from "@/app/types";
import { deleteNote, getNote } from "@/app/lib/api";

export default function NoteDetail() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        setLoading(true);
        const data = await getNote(id);
        setNote(data);
      } catch (err) {
        toast.error("Failed to load note");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchNote();
    }
  }, [id]);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this note?")) return;

    const toastId = toast.loading("Deleting note...");

    try {
      setDeleting(true);
      await deleteNote(id);
      toast.success("Note deleted successfully!", { id: toastId });
      router.push("/");
      router.refresh();
    } catch (err) {
      toast.error("Failed to delete note", { id: toastId });
      console.error(err);
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-red-600 mb-4">Note not found</p>
          <Link href="/" className="text-blue-600 hover:text-blue-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push("/")}
              className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
              disabled={deleting}
            >
              <ArrowLeft
                className="text-gray-700 dark:text-gray-300"
                size={24}
              />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {note.title}
              </h1>
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-500 dark:text-gray-400">
                <Calendar size={16} />
                <span>Created: {formatDate(note.createdAt)}</span>
                {note.updatedAt && note.updatedAt !== note.createdAt && (
                  <span>• Updated: {formatDate(note.updatedAt)}</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/notes/${id}/edit`}
              className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
            >
              <Edit size={20} />
            </Link>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            {note.content
              .split("\n")
              .map((paragraph: string, index: number) => (
                <p
                  key={index}
                  className="mb-4 text-gray-800 dark:text-gray-200 whitespace-pre-wrap"
                >
                  {paragraph}
                </p>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
