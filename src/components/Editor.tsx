import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Note } from '@/hooks/useNotes';
import { cn } from '@/lib/utils';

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
            className="relative"
          >
            <textarea
              ref={textareaRef}
              value={note.content}
              onChange={(e) => onContentChange(e.target.value)}
              placeholder="Start writing..."
              className={cn(
                "editor-textarea",
                "focus:outline-none focus:ring-2 focus:ring-primary/20 focus:ring-offset-0",
                "transition-all duration-200"
              )}
              spellCheck
            />
            <div className="absolute bottom-4 right-4 bg-secondary/50 text-secondary-foreground text-xs px-2 py-1 rounded-full">
              {note.content.length} characters
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
