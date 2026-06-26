// app/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";
import toast from "react-hot-toast";
import { getNotes } from "./lib/api";
import { Note } from "./types";

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        setLoading(true);
        const data = await getNotes();
        setNotes(data);
        console.log("data", data);
      } catch (err) {
        toast.error("Failed to load notes");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchNotes();
  }, []);

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            ThinkBoard
          </h1>
          <Link
            href="/notes"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <Plus size={20} />
            New Note
          </Link>
        </div>

        {/* Search */}
        <div className="mb-6 relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white"
          />
        </div>

        {/* Notes Grid */}
        {loading ?
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredNotes.length > 0 ?
              filteredNotes.map((note) => (
                <Link
                  key={note._id}
                  href={`/notes/${note._id}`}
                  className="block p-6 rounded-xl shadow-sm hover:shadow-md transition-all hover:scale-[1.02] bg-white dark:bg-gray-800"
                >
                  <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                    {note.title}
                  </h3>
                  <p className="mb-3 line-clamp-2 text-gray-600 dark:text-gray-300">
                    {note.content}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(note.createdAt).toLocaleDateString()}
                  </p>
                </Link>
              ))
            : <div className="col-span-2 text-center py-12 text-gray-500">
                <p className="text-lg">No notes found</p>
                <p className="text-sm mt-2">Create your first note!</p>
              </div>
            }
          </div>
        }
      </div>
    </div>
  );
}
