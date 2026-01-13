import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Note } from '@/hooks/useNotes';

interface EditorProps {
  note: Note | null;
  isPreviewMode: boolean;
  onContentChange: (content: string) => void;
}

export function Editor({ note, isPreviewMode, onContentChange }: EditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Focus textarea when switching to write mode or when note changes
  useEffect(() => {
    if (!isPreviewMode && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isPreviewMode, note?.id]);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.max(textarea.scrollHeight, window.innerHeight - 192) + 'px';
    }
  }, [note?.content]);

  if (!note) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        <p className="text-xl">Select a note or create a new one</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto editor-container">
      <AnimatePresence mode="wait">
        {isPreviewMode ? (
          <motion.article
            key="preview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="prose-notepad"
          >
            {note.content ? (
              <ReactMarkdown>{note.content}</ReactMarkdown>
            ) : (
              <p className="text-muted-foreground italic">Nothing to preview yet...</p>
            )}
          </motion.article>
        ) : (
          <motion.div
            key="editor"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <textarea
              ref={textareaRef}
              value={note.content}
              onChange={(e) => onContentChange(e.target.value)}
              placeholder="Start writing..."
              className="editor-textarea"
              spellCheck
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
