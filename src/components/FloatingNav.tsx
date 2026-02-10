import { motion } from 'framer-motion';
import { Menu, Eye, Pen, Plus, Trash2, Save } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface FloatingNavProps {
  isPreviewMode: boolean;
  onTogglePreview: () => void;
  onOpenNotesList: () => void;
  onNewNote: () => void;
  onDeleteNote: () => void;
  hasActiveNote: boolean;
}

export function FloatingNav({
  isPreviewMode,
  onTogglePreview,
  onOpenNotesList,
  onNewNote,
  onDeleteNote,
  hasActiveNote,
}: FloatingNavProps) {
  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300, delay: 0.2 }}
      className="floating-nav"
    >
      {/* Notes List Toggle */}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onOpenNotesList}
            className="nav-button"
            aria-label="Open notes list"
          >
            <Menu className="w-5 h-5" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p>Notes</p>
        </TooltipContent>
      </Tooltip>

      {/* Divider */}
      <div className="w-px h-6 bg-border mx-1" />

      {/* Write Mode */}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={() => isPreviewMode && onTogglePreview()}
            className={cn('nav-button', !isPreviewMode && 'nav-button-active')}
            aria-label="Write mode"
          >
            <Pen className="w-5 h-5" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p>Write</p>
        </TooltipContent>
      </Tooltip>

      {/* Preview Mode */}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={() => !isPreviewMode && onTogglePreview()}
            className={cn('nav-button', isPreviewMode && 'nav-button-active')}
            aria-label="Preview mode"
          >
            <Eye className="w-5 h-5" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p>Preview</p>
        </TooltipContent>
      </Tooltip>

      {/* Divider */}
      <div className="w-px h-6 bg-border mx-1" />

      {/* New Note */}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onNewNote}
            className="nav-button"
            aria-label="New note"
          >
            <Plus className="w-5 h-5" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p>New note</p>
        </TooltipContent>
      </Tooltip>

      {/* Save Note */}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            className="nav-button"
            aria-label="Save note"
          >
            <Save className="w-5 h-5" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p>Save note</p>
        </TooltipContent>
      </Tooltip>

      {/* Delete Note */}
      <Tooltip>
        <TooltipTrigger asChild>
          <button
            onClick={onDeleteNote}
            disabled={!hasActiveNote}
            className={cn(
              'nav-button',
              !hasActiveNote && 'opacity-40 cursor-not-allowed'
            )}
            aria-label="Delete note"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </TooltipTrigger>
        <TooltipContent side="top">
          <p>Delete note</p>
        </TooltipContent>
      </Tooltip>
    </motion.nav>
  );
}
