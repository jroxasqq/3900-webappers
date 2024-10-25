import { Box, Divider, IconButton, styled, ToggleButton, ToggleButtonGroup, Toolbar } from "@mui/material";
import { Dispatch, EditorContent, useEditor } from "@tiptap/react";
import Image from '@tiptap/extension-image';
import Text from '@tiptap/extension-text';
import Youtube from "@tiptap/extension-youtube";
import StarterKit from "@tiptap/starter-kit";
import Underline from '@tiptap/extension-underline';
import Heading from "@tiptap/extension-heading";
import ImageResize from 'tiptap-extension-resize-image';
import MenuBar from "./MenuBar";
import { useEffect } from "react";



const TextEditor: React.FC<{
  editable: boolean
}> = ({ editable }) => {
    const editor = useEditor({
      extensions: [
        StarterKit,
        Image,
        Text,
        Youtube,
        Underline,
        Heading.configure({
          levels: [2, 4],
        }),
        ImageResize,
      ],
      content: "",
    });

    useEffect(() => {
      editor?.setEditable(editable);
    }, [editable])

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