'use client';

import React, { useEffect } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import Heading from '@tiptap/extension-heading';
import Link from '@tiptap/extension-link';
import EditorMenu from './EditorMenu';

type TiptapProps = {
  value?: string; // html string
  onChange?: (html: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  className?: string;
};

export default function Tiptap({
  value,
  onChange,
  onBlur,
  placeholder,
  className,
}: TiptapProps) {
  // use initial content from prop (empty string if not provided)
  const initial = typeof value === 'string' ? value : '';

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: false,
      }),
      Heading.configure({ levels: [1, 2, 3] }),
      Link.configure({ openOnClick: false }),
      Placeholder.configure({
        placeholder: placeholder ?? 'Enter description...',
        showOnlyWhenEditable: true,
      }),
    ],
    content: initial,
    // onUpdate will be called by the editor; we forward HTML to parent
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      if (onChange) onChange(html);
    },
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class:
          'prose prose-invert focus:outline-none max-w-none min-h-[8rem] p-4 text-sm leading-6',
        spellCheck: 'false',
      },
    },
  });

  // Keep editor content in sync if the `value` prop changes externally.
  useEffect(() => {
    if (!editor) return;
    const html = typeof value === 'string' ? value : '';
    // Only update the editor if the incoming html differs from current
    if (html !== editor.getHTML()) {
      // setContent accepts an options object; avoid passing `false` which causes the TS error
      // emitUpdate false prevents triggering onUpdate/onChange when programmatically setting content
      editor.commands.setContent(html, { emitUpdate: false });
    }
  }, [value, editor]);

  // Wire blur to caller
  useEffect(() => {
    if (!editor || !onBlur) return;
    const handleBlur = () => {
      try {
        onBlur();
      } catch {
        // no-op
      }
    };
    editor.on('blur', handleBlur);
    return () => {
      editor.off('blur', handleBlur);
    };
  }, [editor, onBlur]);

  if (!editor) return null;

  return (
    <div className={className ?? 'mx-auto w-full'}>
      <div className='rounded-md'>
        <EditorMenu editor={editor} />
        <div className="">
          <EditorContent className='bg-white dark:bg-[#242526] text-black dark:text-gray-700' editor={editor} />
        </div>
      </div>
    </div>
  );
}
