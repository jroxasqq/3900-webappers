import { Box } from "@mui/material";
import { useEffect } from "react";
import { SectionContentContent } from "@/types";

import { EditorContent, useEditor } from "@tiptap/react";
import Image from '@tiptap/extension-image';
import Text from '@tiptap/extension-text';
import Youtube from "@tiptap/extension-youtube";
import StarterKit from "@tiptap/starter-kit";
import Underline from '@tiptap/extension-underline';
import Heading from "@tiptap/extension-heading";
import ImageResize from 'tiptap-extension-resize-image';
import { generateHTML } from '@tiptap/core';

import MenuBar from "./MenuBar";
import { useState } from "react";

const TextEditor: React.FC<{
  editable: boolean;
  sectionContent: any;
  setSectionContent: Function;
}> = ({ editable, sectionContent, setSectionContent }) => {
  const extensions = [
    StarterKit,
    Youtube,
    Underline,
    ImageResize,
  ];

  const isDefault = (obj: Object) => {
    const defaultContent: Object = { question: '', options: ['Option 1'], correct_answer: 'Option 1' };
    console.log(obj);
    return (
      !obj
      || JSON.stringify(obj) === JSON.stringify(defaultContent)
      || JSON.stringify(obj) === JSON.stringify({})
    );
  };

  const editor = useEditor({
    extensions,
    content: isDefault(sectionContent) ? `` : generateHTML(sectionContent, extensions),
    onUpdate: ({ editor }) => {
      const json = editor.getJSON();
      setSectionContent(json);
    },
  });

  useEffect(() => {
    editor?.setEditable(editable);
  }, [editable]);

  return (
    editor ?
    <Box sx={{ width: '100%', border: editable ? 'solid lightgray 1px' : 'none' }}>
      { editable && <MenuBar editor={editor} /> }
      <EditorContent editor={editor} />
    </Box>
    :
    <></>
  )
}

export default TextEditor;