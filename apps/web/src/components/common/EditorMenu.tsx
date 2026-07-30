// components/EditorMenu.tsx
import React from 'react';
import { Editor } from '@tiptap/react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Link as LinkIcon,
  List as BulletIcon,
  ListOrdered as OrderedIcon,
} from 'lucide-react';
import { Level } from '@tiptap/extension-heading';

function IconButton({ active, onClick, children }: any) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-md px-2 py-1 text-sm transition focus:outline-none ${
        active ? 'bg-white/10' : 'hover:bg-white/5'
      }`}>
      {children}
    </button>
  );
}

export default function EditorMenu({ editor }: { editor: Editor | null }) {
  if (!editor) return null;

  return (
    <div className="flex items-center gap-2 border-b border-[#222] p-3 dark:bg-[#111113]">
      <div className="flex gap-1">
        <IconButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          active={editor.isActive('bold')}>
          <Bold size={16} />
        </IconButton>

        <IconButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          active={editor.isActive('italic')}>
          <Italic size={16} />
        </IconButton>

        <IconButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          active={editor.isActive('underline')}>
          <Underline size={16} />
        </IconButton>

        <IconButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          active={editor.isActive('strike')}>
          <Strikethrough size={16} />
        </IconButton>

        <IconButton
          onClick={() => {
            const url = window.prompt('Link URL');
            if (url) {
              editor
                .chain()
                .focus()
                .extendMarkRange('link')
                .setLink({ href: url })
                .run();
            }
          }}
          active={editor.isActive('link')}>
          <LinkIcon size={16} />
        </IconButton>

        {/* LISTS */}
        <IconButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          active={editor.isActive('bulletList')}>
          <BulletIcon size={16} />
        </IconButton>

        <IconButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          active={editor.isActive('orderedList')}>
          <OrderedIcon size={16} />
        </IconButton>
      </div>

      {/* Heading selector unchanged — you can swap to icons if preferred */}
      <div className="ml-4">
        <select
          className="border-none bg-transparent text-sm outline-none"
          value={editor.getAttributes('heading')?.level || 'p'}
          onChange={(e) => {
            const v = e.target.value;
            if (v === 'p') editor.chain().focus().setParagraph().run();
            else {
              editor
                .chain()
                .focus()
                .toggleHeading({ level: v as unknown as Level })
                .run();
            }
          }}>
          <option value="p">Normal</option>
          <option value="1">H1</option>
          <option value="2">H2</option>
          <option value="3">H3</option>
        </select>
      </div>
    </div>
  );
}
