import { sectionData, SectionsData } from "@/types";
import { Box, Button, Modal, Typography } from "@mui/material";
import axios from "axios";
import config from "@/src/config.json";
import { fetchContent } from "@/src/fetchHelpers";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 4,
};


// A modal for content delete confirmation
const ContentDeleteModal: React.FC<{
    tutorialId?: string,
    setSelected: Function,
    sectionId: string,
    section: sectionData,
    sectionsData?: SectionsData,
    setSectionsData?: Function,
    open: boolean,
    closeModal: () => void,
}> = ({
    tutorialId,
    setSelected,
    sectionId,
    section,
    sectionsData,
    setSectionsData,
    open, 
    closeModal
}) => {

  // TODO delete based on id instead of title
  const deleteContent = async (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (sectionsData && setSectionsData) {
      try {
        const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

        // Remove item in the backend.
        await axios.delete(`${config.BASE_URL}/api/tutorial/${tutorialId}/content/${sectionId}`, auth);

        if (tutorialId && setSectionsData)
          fetchContent(tutorialId, setSectionsData);

        setSelected("");
      } catch (error) {
        console.log(error);
      }
    }
  }

  return (
    <Modal
      open={open}
      onClose={closeModal}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={style}>
        <Typography variant="h5">
          Delete this section?
        </Typography>
        <br/>
        <Typography variant="subtitle1">
          Are you sure you want to delete
          <br/>
          {section.sectionTitle}?
        </Typography>
        <br/>
        <Typography variant="subtitle1">
          This action cannot be undone.
        </Typography>
        <br/>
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
            onClick={deleteContent}
            color="error"
          >
            Delete
          </Button>
        </Box>
      </Box>
    </Modal>
  )
}

export default ContentDeleteModal;