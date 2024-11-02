import { Box } from "@mui/material";
import { useEffect, useState } from "react";

import { EditorContent, useEditor } from "@tiptap/react";
import Youtube from "@tiptap/extension-youtube";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import ImageResize from "tiptap-extension-resize-image";
import { generateHTML } from "@tiptap/core";

import MenuBar from "./MenuBar";

const TextEditor: React.FC<{
  editable: boolean;
  sectionContent: any;
  setSectionContent: Function;
}> = ({ editable, sectionContent, setSectionContent }) => {
  const extensions = [
    StarterKit,
    Youtube,
    Underline,
    ImageResize.configure({ inline: true, allowBase64: true }),
  ];

  const isDefault = (obj: Object) => {
    const defaultContent: Object = {
      question: "",
      options: ["Option 1"],
      correct_answer: "Option 1",
    };
    return (
      !obj ||
      JSON.stringify(obj) === JSON.stringify(defaultContent) ||
      JSON.stringify(obj) === JSON.stringify({})
    );
  };

  const editor = useEditor({
    extensions,
    content: isDefault(sectionContent.content)
      ? ``
      : generateHTML(sectionContent.content, extensions),
    parseOptions: {
      preserveWhitespace: 'full',
    },
    onBlur: ({ editor }) => {
      const json = editor.getJSON();
      setSectionContent({ content: json });
    },
  });

  useEffect(() => {
    editor?.commands.setContent(
      isDefault(sectionContent.content)
        ? ``
        : generateHTML(sectionContent.content, extensions)
    );
  }, [editor, sectionContent.content]);

  useEffect(() => {
    editor?.setEditable(editable);
  }, [editable]);

  return editor ? (
    <Box
      sx={{ width: "100%", border: editable ? "solid lightgray 1px" : "none" }}
    >
      {editable && <MenuBar editor={editor} setSectionContent={setSectionContent} />}
      <EditorContent editor={editor} />
    </Box>
  ) : (
    <></>
  );
};

export default TextEditor;
