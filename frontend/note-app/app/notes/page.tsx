"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import NoteForm from "@/components/NoteForm";

export default function CreateNote() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => router.push("/")}
            className="p-2 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="text-gray-700 dark:text-gray-300" size={24} />
          </button>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Create New Note
          </h1>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <NoteForm isEditing={false} />
        </div>
      </div>
    </div>
  );
}
