// components/NoteCard.tsx
"use client";

import { Note } from "@/app/types";
import Link from "next/link";

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Link
      href={`/notes/${note._id}`}
      className="block p-6 rounded-xl shadow-sm hover:shadow-md transition-all hover:scale-[1.02] bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700"
    >
      <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
        {note.title}
      </h3>
      <p className="mb-3 line-clamp-2 text-gray-600 dark:text-gray-300">
        {note.content}
      </p>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {formatDate(note.createdAt)}
      </p>
    </Link>
  );
}
