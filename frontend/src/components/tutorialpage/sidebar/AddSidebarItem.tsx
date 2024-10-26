import { MenuItem } from "@mui/material";
import axios from "axios";

import { SectionsData } from "@/types";
import config from "@/src/config.json";
import { fetchContent } from "@/src/fetchHelpers";

const AddSidebarItem = ({
  tutorialId,
  titles,
  setTitles,
  sectionsData,
  setSectionsData
}: {
  tutorialId: string,
  titles: string[],
  setTitles: Function,
  sectionsData: SectionsData,
  setSectionsData: Function
}) => {
  const handleClick = async () => {

    // Find unique name for the new section.
    let name = 'Untitled Section';
    let counter = 1;
    while (true) {
      if (titles.includes(`${name} ${counter}`))
        counter++
      else
        break
    }

    try {
      const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };

      const body = {
        type: 'multiple choice',
        title: `${name} ${counter}`,
        question: '',
        options: ['Option 1'],
        correct_answer: 'Option 1',
        adaptive_pathway: {
          type: 'none',
          on_next: 'End'
        }
      };

      // Add new content to the backend.
      await axios.post(`${config.BASE_URL}/api/tutorial/${tutorialId}/content?section=${titles.length}`, body, auth);

      fetchContent(tutorialId, setSectionsData);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      <MenuItem
        sx={{
          backgroundColor: 'gray',
          padding: '0.8em 1.5em',
          justifyContent: 'center'
        }}
        onClick={handleClick}
      >
        + Add Section
      </MenuItem>
      <hr />
    </>
  )
}

export default AddSidebarItem;