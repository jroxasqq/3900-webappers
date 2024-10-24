import { MenuItem } from "@mui/material";
import axios from "axios";

import { SectionsData } from "@/types";
import config from "@/src/config.json";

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
    let name = 'Untitled Section';

    // Find unique name for the new section.
    let counter = 1;
    while (true) {
      if (titles.includes(`${name} ${counter}`))
        counter++
      else
        break
    }

    setTitles([...titles, `${name} ${counter}`]);

    const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } };
    const contentBody = {
      type: 'multiple choice',
      title: 'Untitled Section',
      question: '',
      options: ['Option 1'],
      correct_answer: 'Option 1',
      adaptive_pathway: {
        type: null,
        on_next: null
      }
    };

    try {
      // Add new content to the backend.
      const res = await axios.post(`${config.BASE_URL}/api/tutorial/${tutorialId}/content?section=${titles.length}`, contentBody, auth);

      // Add new section to sectionsData.
      const newSection = {
        [`${name} ${counter}`]: {
          contentId: res.data.content_id,
          sectionType: 'multiple choice',
          sectionContent: { question: '', options: ['Option 1'], correct_answer: 'Option 1' },
          adaptiveData: { type: 'none', next_question: 'End' }
        }
      };
      setSectionsData({ ...sectionsData, ...newSection });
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