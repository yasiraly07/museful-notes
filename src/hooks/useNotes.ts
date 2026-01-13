import { useState, useEffect, useCallback } from 'react';

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'notepad-notes';
const ACTIVE_NOTE_KEY = 'notepad-active-note';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function getNotesFromStorage(): Note[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveNotesToStorage(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function getActiveNoteId(): string | null {
  return localStorage.getItem(ACTIVE_NOTE_KEY);
}

function saveActiveNoteId(id: string): void {
  localStorage.setItem(ACTIVE_NOTE_KEY, id);
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);

  // Load notes from localStorage on mount
  useEffect(() => {
    const storedNotes = getNotesFromStorage();
    const storedActiveId = getActiveNoteId();

    if (storedNotes.length === 0) {
      // Create a welcome note
      const welcomeNote: Note = {
        id: generateId(),
        title: 'Welcome to Notepad',
        content: `# Welcome to Your Writing Space

This is your personal sanctuary for thoughts, ideas, and words.

## Getting Started

- **Write freely** — Let your thoughts flow
- **Preview your work** — Toggle between write and preview modes
- **Save automatically** — Your notes are saved as you type

> "Start writing, no matter what. The water does not flow until the faucet is turned on." — Louis L'Amour

---

Create a new note or start editing this one. Happy writing! ✨`,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      setNotes([welcomeNote]);
      setActiveNoteId(welcomeNote.id);
      saveNotesToStorage([welcomeNote]);
      saveActiveNoteId(welcomeNote.id);
    } else {
      setNotes(storedNotes);
      // Use stored active ID or fall back to first note
      const validActiveId = storedActiveId && storedNotes.some(n => n.id === storedActiveId)
        ? storedActiveId
        : storedNotes[0]?.id || null;
      setActiveNoteId(validActiveId);
      if (validActiveId) {
        saveActiveNoteId(validActiveId);
      }
    }
  }, []);

  const activeNote = notes.find(n => n.id === activeNoteId) || null;

  const createNote = useCallback(() => {
    const newNote: Note = {
      id: generateId(),
      title: 'Untitled',
      content: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    const updatedNotes = [newNote, ...notes];
    setNotes(updatedNotes);
    setActiveNoteId(newNote.id);
    saveNotesToStorage(updatedNotes);
    saveActiveNoteId(newNote.id);
    return newNote;
  }, [notes]);

  const updateNote = useCallback((id: string, updates: Partial<Pick<Note, 'title' | 'content'>>) => {
    setNotes(currentNotes => {
      const updatedNotes = currentNotes.map(note => {
        if (note.id === id) {
          const updatedNote = {
            ...note,
            ...updates,
            updatedAt: Date.now(),
          };
          // Auto-generate title from first line if title not explicitly set
          if (updates.content && !updates.title) {
            const firstLine = updates.content.split('\n')[0]
              .replace(/^#+\s*/, '')
              .trim();
            if (firstLine) {
              updatedNote.title = firstLine.slice(0, 50);
            } else if (!note.content) {
              updatedNote.title = 'Untitled';
            }
          }
          return updatedNote;
        }
        return note;
      });
      saveNotesToStorage(updatedNotes);
      return updatedNotes;
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes(currentNotes => {
      const updatedNotes = currentNotes.filter(note => note.id !== id);
      saveNotesToStorage(updatedNotes);

      // If we deleted the active note, switch to another
      if (id === activeNoteId && updatedNotes.length > 0) {
        setActiveNoteId(updatedNotes[0].id);
        saveActiveNoteId(updatedNotes[0].id);
      } else if (updatedNotes.length === 0) {
        setActiveNoteId(null);
      }

      return updatedNotes;
    });
  }, [activeNoteId]);

  const selectNote = useCallback((id: string) => {
    setActiveNoteId(id);
    saveActiveNoteId(id);
  }, []);

  return {
    notes,
    activeNote,
    activeNoteId,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  };
}
