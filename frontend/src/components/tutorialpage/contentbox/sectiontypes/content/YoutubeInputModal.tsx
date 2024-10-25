import RegexTextField from "@/src/components/RegexTextField";
import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import { Editor } from "@tiptap/react";
import { useState } from "react";

const style = {
  position: 'absolute' as 'absolute',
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
  

const YoutubeInputModal: React.FC<{
    editor: Editor;
    open: boolean;
    closeModal: () => void
}> = ({ open, closeModal, editor }) => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState(false);

  const addYoutubeVideo = () => {
    if (editor && url) {
      editor.commands.setYoutubeVideo({
        src: url,
        width: 640,
        height: 480,
      })
    }
    closeModal();
    setUrl("");
  }

  return (
    <Modal
      open={open}
      onClose={closeModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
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