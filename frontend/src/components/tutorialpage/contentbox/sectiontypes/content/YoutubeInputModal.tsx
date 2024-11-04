import RegexTextField from "@/src/components/forms/RegexTextField";
import { SectionContent } from "@/types";
import { Box, Button, Modal, Typography } from "@mui/material";
import { Editor } from "@tiptap/react";
import { useState } from "react";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
  display: 'flex',
  flexDirection: 'column',
  gap: 3
};
  
/**
 * A component for adding a video to the text editor
 */
const YoutubeInputModal: React.FC<{
    editor: Editor;
    open: boolean;
    setSectionContent: (_: SectionContent) => void;
    closeModal: () => void;
}> = ({ open, closeModal, setSectionContent, editor }) => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState(false);

  const addYoutubeVideo = () => {
    if (editor && url) {
      editor.commands.setYoutubeVideo({
        src: url,
        width: 480,
        height: 360,
      })
      const json = editor.getJSON();
      setSectionContent({ content: json });
    }
    closeModal();
    setUrl("");
  }

  return (
    <Modal
      open={open}
      onClose={closeModal}
    >
      <Box sx={style}>
        <Typography variant="subtitle1">
          Please enter a YouTube link.
        </Typography>
        <RegexTextField
          label="URL"
          value={url}
          setValue={setUrl}
          error={error}
          setError={setError}
          regex={/youtube.com\/.*/} //check if string is not just whitespace
          helperText=""
          errorText="Must be a YouTube link"
        />
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'end',
            gap: 2
          }}
        >
          <Button variant="outlined" onClick={closeModal}>Cancel</Button>
          <Button
            variant="contained"
            onClick={addYoutubeVideo}
            disabled={error}
          >
            Add Video
          </Button>
        </Box>
      </Box>
    </Modal>
)
}

export default YoutubeInputModal;