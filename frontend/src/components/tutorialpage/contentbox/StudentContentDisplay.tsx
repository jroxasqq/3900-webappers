import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import Youtube from "@tiptap/extension-youtube";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import ImageResize from "tiptap-extension-resize-image";
import { generateHTML } from "@tiptap/core";
import { Box } from "@mui/material";

/**
 * A component for displaying "content" type sections to students
 */
const StudentContentDisplay: React.FC<{
  sectionContent: object[];
  setResponseData?: (responseData: object) => void;
}> = ({ sectionContent, setResponseData }) => {
  const extensions = [
    StarterKit,
    Youtube,
    Underline,
    ImageResize.configure({ inline: true, allowBase64: true }),
  ];

  const editor = useEditor({
    extensions,
    immediatelyRender: false,
    content: generateHTML(sectionContent, extensions),
    editable: false, // Ensures read-only mode
  });

  useEffect(() => {
    if (editor) {
      editor.commands.setContent(generateHTML(sectionContent, extensions));
    }

    if (setResponseData) {
      setResponseData({});
    }
  }, [editor, sectionContent]);

  return editor ? (
    <Box sx={{ width: "100%", border: "none" }}>
      <EditorContent editor={editor} />
    </Box>
  ) : (
    <></>
  );
};

export default StudentContentDisplay;
