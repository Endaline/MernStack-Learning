import Note from "../models/Note.js";

export async function getAllNotes(req, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 }); // .sort({ createdAt: -1  }) means show the newest first
    res.status(200).json(notes);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getNoteById(req, res) {
  try {
    const { id } = req.params;

    const note = await Note.findById(id);

    if (!note) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json(note);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Internal server error",
    });
  }
}

export async function createNote(req, res) {
  try {
    const { title, content } = req.body;
    const notes = await Note.create({ title, content });

    res.status(201).json(notes);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function updatNote(req, res) {
  try {
    const { id } = req.params;
    const note = await Note.findOneAndUpdate(
      { _id: id },
      { ...req.body },
      { new: true },
    );
    if (!note) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.status(200).json(note);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteNote(req, res) {
  try {
    const { id } = req.params;
    const note = await Note.findOneAndDelete({ _id: id });

    if (!note) {
      return res.status(404).json({ error: "No such note" });
    }
    res.status(200).json(note);
  } catch (error) {
    console.log(error);
    return res.status(404).json({ error: "No such note" });
  }
}
