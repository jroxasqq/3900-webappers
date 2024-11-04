import ImageUploadButtton from "@/src/components/forms/ImageUploadButton";
import { SectionContent } from "@/types";
import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import { Editor } from "@tiptap/react";
import { useEffect } from "react";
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
  gap: 3,
};

/**
 * A component for adding an image to the text editor
 */
const ImageInputModal: React.FC<{
    editor: Editor;
    open: boolean;
    closeModal: () => void;
    setSectionContent: (_: SectionContent) => void;
}> = ({ open, closeModal, setSectionContent, editor }) => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const img = new Image();
  img.src = url;

  useEffect(() => {
    img.src = url;
    img.onload = () => {
      setError("")
    };
    img.onerror = () => {
      if (url) {
        setError("Please enter a valid image address.");
      }
    };
  }, [url])

  const addImage = (url: string) => {
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
      const json = editor.getJSON();
      setSectionContent({ content: json });
    }
    clearValuesandClose();
  }

  const clearValuesandClose = () => {
    setUrl("");
    setError("");
    closeModal();
  }

  return (
    <Modal
      open={open}
      onClose={closeModal}
    >
      <Box sx={style}>
        <Box sx={{   display: 'flex', flexDirection: 'column', gap: 1}}>
          <Typography variant="subtitle1">
            Please enter an image link.
          </Typography>
          <TextField
            label="URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <Typography align="center" >or</Typography>
          <ImageUploadButtton setImage={setUrl} setError={setError} />
          {error && <Typography variant='caption' color='error'>{error}</Typography>}
        </Box>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'end',
            gap: 2
          }}
        >
          <Button variant="outlined" onClick={clearValuesandClose}>Cancel</Button>
          <Button 
            variant="contained"
            onClick={() => addImage(url)}
          >
            Add Image
          </Button>
        </Box>
      </Box>
    </Modal>
)
}

export default ImageInputModal;