import { sectionData, SectionsData } from "@/types";
import { Box, Button, Modal, Typography } from "@mui/material";
import axios from "axios";
import config from "@/src/config.json";
import { fetchContent } from "@/src/fetchHelpers";
import { modalStyle } from "@/src/styles";

type ContentDeleteModalProps = {
  tutorialId?: string,
  setSelected: (_: string) => void,
  sectionId: string,
  section: sectionData,
  sectionsData?: SectionsData,
  setSectionsData?: (_: SectionsData) => void,
  open: boolean,
  closeModal: () => void,
}

/**
 * A modal for content delete confirmation
 */
const ContentDeleteModal: React.FC<ContentDeleteModalProps> = ({
    tutorialId,
    setSelected,
    sectionId,
    section,
    sectionsData,
    setSectionsData,
    open,
    closeModal
}) => {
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
    >
      <Box sx={modalStyle}>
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