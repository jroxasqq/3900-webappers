import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import Youtube from "@tiptap/extension-youtube";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import ImageResize from "tiptap-extension-resize-image";
import { generateHTML } from "@tiptap/core";
import { Box } from "@mui/material";
import { Content } from "@/types";

export const StudentContentDisplay: React.FC<{
  sectionContent: Object[];
  setResponseData: (responseData: object) => void;
}> = ({ sectionContent, setResponseData }) => {
  const extensions = [StarterKit, Youtube, Underline, ImageResize];

  const editor = useEditor({
    extensions,
    immediatelyRender: false,
    content: generateHTML(sectionContent, extensions),
    editable: false, // Ensures read-only mode
  });

  useEffect(() => {
    if (editor) {
      console.log(sectionContent);
      editor.commands.setContent(generateHTML(sectionContent, extensions));
    }
    setResponseData({});
  }, [editor, sectionContent]);

  return editor ? (
    <Box sx={{ width: "100%", border: "none" }}>
      <EditorContent editor={editor} />
    </Box>
  ) : (
    <></>
  );
};
