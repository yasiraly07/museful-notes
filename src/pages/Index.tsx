import { useState, useCallback } from 'react';
import { useNotes } from '@/hooks/useNotes';
import { Editor } from '@/components/Editor';
import { FloatingNav } from '@/components/FloatingNav';
import { NotesSidebar } from '@/components/NotesSidebar';

const Index = () => {
  const {
    notes,
    activeNote,
    activeNoteId,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  } = useNotes();

  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleContentChange = useCallback((content: string) => {
    if (activeNoteId) {
      updateNote(activeNoteId, { content });
    }
  }, [activeNoteId, updateNote]);

  const handleNewNote = useCallback(() => {
    createNote();
    setIsPreviewMode(false);
    setIsSidebarOpen(false);
  }, [createNote]);

  const handleDeleteNote = useCallback(() => {
    if (activeNoteId && notes.length > 0) {
      deleteNote(activeNoteId);
    }
  }, [activeNoteId, notes.length, deleteNote]);

  const handleSelectNote = useCallback((id: string) => {
    selectNote(id);
    setIsPreviewMode(false);
  }, [selectNote]);

  return (
    <div className="min-h-full bg-background overflow-x-hidden">
      {/* Notes Sidebar */}
      <NotesSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        notes={notes}
        activeNoteId={activeNoteId}
        onSelectNote={handleSelectNote}
        onCreateNote={handleNewNote}
        onDeleteNote={deleteNote}
      />

      {/* Main Editor */}
      <main className="min-h-full pb-24">
        <Editor
          note={activeNote}
          isPreviewMode={isPreviewMode}
          onContentChange={handleContentChange}
        />
      </main>

      {/* Floating Navigation */}
      <FloatingNav
        isPreviewMode={isPreviewMode}
        onTogglePreview={() => setIsPreviewMode(!isPreviewMode)}
        onOpenNotesList={() => setIsSidebarOpen(true)}
        onNewNote={handleNewNote}
        onDeleteNote={handleDeleteNote}
        hasActiveNote={!!activeNote}
      />
    </div>
  );
};

export default Index;
