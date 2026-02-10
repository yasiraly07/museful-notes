import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Trash2, Search } from 'lucide-react';
import { Note } from '@/hooks/useNotes';
import { cn } from '@/lib/utils';

interface NotesSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  notes: Note[];
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  onCreateNote: () => void;
  onDeleteNote: (id: string) => void;
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (days === 0) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } else if (days === 1) {
    return 'Yesterday';
  } else if (days < 7) {
    return date.toLocaleDateString([], { weekday: 'long' });
  } else {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
}

function getPreview(content: string): string {
  const lines = content.split('\n').filter(line => {
    const trimmed = line.trim();
    return trimmed && !trimmed.startsWith('#');
  });
  const preview = lines[0] || '';
  return preview.slice(0, 60) + (preview.length > 60 ? '...' : '');
}

export function NotesSidebar({
  isOpen,
  onClose,
  notes,
  activeNoteId,
  onSelectNote,
  onCreateNote,
  onDeleteNote,
}: NotesSidebarProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-foreground/10 backdrop-blur-sm z-30"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="notes-sidebar"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
              <h2 className="text-lg font-semibold text-sidebar-foreground">Notes</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={onCreateNote}
                  className="p-2 rounded-full hover:bg-sidebar-accent transition-colors text-sidebar-foreground"
                  aria-label="New note"
                >
                  <Plus className="w-5 h-5" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-full hover:bg-sidebar-accent transition-colors text-sidebar-foreground"
                  aria-label="Close sidebar"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Search bar */}
            <div className="p-4 border-b border-sidebar-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-sidebar-foreground/50" />
                <input
                  type="text"
                  placeholder="Search notes..."
                  className="w-full pl-10 pr-4 py-2 bg-sidebar-accent rounded-lg text-sidebar-foreground placeholder:text-sidebar-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>

            {/* Notes List */}
            <div className="overflow-y-auto h-[calc(100%-8rem)]">
              {notes.length === 0 ? (
                <div className="p-4 text-center text-muted-foreground">
                  <p>No notes yet</p>
                  <button
                    onClick={onCreateNote}
                    className="mt-2 text-accent hover:underline"
                  >
                    Create your first note
                  </button>
                </div>
              ) : (
                <ul>
                  {notes.map(note => (
                    <li
                      key={note.id}
                      className={cn(
                        'note-item group relative',
                        note.id === activeNoteId && 'note-item-active'
                      )}
                      onClick={() => {
                        onSelectNote(note.id);
                        onClose();
                      }}
                    >
                      <h3 className="note-item-title">{note.title || 'Untitled'}</h3>
                      <p className="note-item-preview">{getPreview(note.content)}</p>
                      <span className="note-item-date">{formatDate(note.updatedAt)}</span>

                      {/* Delete button */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteNote(note.id);
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full
                                   opacity-0 group-hover:opacity-100 transition-opacity
                                   hover:bg-destructive/10 text-destructive"
                        aria-label="Delete note"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
