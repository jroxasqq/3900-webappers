import RegexTextField from "@/src/components/RegexTextField";
import { Box, Button, Modal, TextField, Typography } from "@mui/material";
import { Editor } from "@tiptap/react";
import { SetStateAction, useCallback } from "react";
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
  

const ImageInputModal: React.FC<{
    editor: Editor;
    open: boolean;
    closeModal: () => void;
    setSectionContent: Function;
}> = ({ open, closeModal, setSectionContent, editor }) => {
  const [url, setUrl] = useState("");

  const addImage = (url: string) => {
    if (url) {
      console.log(url);
      editor.chain().focus().setImage({ src: url }).run()
      const json = editor.getJSON();
      setSectionContent({ content: json });
    }
    closeModal();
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
          Please enter an image link.
        </Typography>
        <TextField
          label="URL"
          defaultValue=""
          onChange={(e) => setUrl(e.target.value)}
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