import { useState } from "react";
import { Box, Divider, IconButton, styled, ToggleButton, ToggleButtonGroup } from "@mui/material";
import { toggleButtonGroupClasses } from '@mui/material/ToggleButtonGroup';

import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import FormatUnderlinedIcon from '@mui/icons-material/FormatUnderlined';
import FormatStrikethroughIcon from '@mui/icons-material/FormatStrikethrough';
import ImageIcon from '@mui/icons-material/Image';
import MovieIcon from '@mui/icons-material/Movie';


import YoutubeInputModal from "./YoutubeInputModal";
import ImageInputModal from "./ImageInputModal";
import { Editor } from "@tiptap/react";
import { SectionContent } from "@/types";


const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  [`& .${toggleButtonGroupClasses.grouped}`]: {
    margin: theme.spacing(0.5),
    border: 0,
    borderRadius: theme.shape.borderRadius,
    [`&.${toggleButtonGroupClasses.disabled}`]: {
      border: 0,
    },
  },
  [`& .${toggleButtonGroupClasses.middleButton},& .${toggleButtonGroupClasses.lastButton}`]:
    {
      marginLeft: -1,
      borderLeft: '1px solid transparent',
    },
}));

/**
 * A menu bar for text formatting or adding images or videos to the text editor
 */
const MenuBar: React.FC<{
  editor: Editor;
  setSectionContent: (_: SectionContent) => void;
}> = ({ editor, setSectionContent }) => {
  const [videoInputOpen, setVideoInputOpen] = useState(false);
  const [imageInputOpen, setImageInputOpen] = useState(false); 

  return (
    <Box sx={{ backgroundColor: '#F3F5FA' }}>
    <StyledToggleButtonGroup
      size="small"
    >
      <ToggleButton value="bold"
        onClick={() => editor.chain().focus().toggleBold().run()}
        selected={editor.isActive("bold")}
      >
        <FormatBoldIcon />
      </ToggleButton>
      <ToggleButton value="italic"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        selected={editor.isActive("italic")}
      >
        <FormatItalicIcon />
      </ToggleButton>
      <ToggleButton value="underlined"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        selected={editor.isActive("underline")}
      >
        <FormatUnderlinedIcon />
      </ToggleButton>
      <ToggleButton value="strike"
        onClick={() => editor.chain().focus().toggleStrike().run()}
        selected={editor.isActive("strike")}
      >
        <FormatStrikethroughIcon />
      </ToggleButton>
      <Divider flexItem orientation="vertical" sx={{ mx: 0.5, my: 1 }} />
      <IconButton onClick={() => setImageInputOpen(true)}>
        <ImageIcon />
      </IconButton>
      <ImageInputModal
        open={imageInputOpen}
        closeModal={() => setImageInputOpen(false)}
        editor={editor}
        setSectionContent={setSectionContent}
      />
      <IconButton onClick={() => setVideoInputOpen(true)}>
        <MovieIcon />
      </IconButton>
      <YoutubeInputModal
        open={videoInputOpen}
        closeModal={() => setVideoInputOpen(false)}
        editor={editor}
        setSectionContent={setSectionContent}
      />
    </StyledToggleButtonGroup>
  </Box>
  )

}

export default MenuBar;