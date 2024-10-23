import { MenuItem } from "@mui/material";

import { SectionsData } from "@/types";

const AddSidebarItem = ({
  titles,
  setTitles,
  sectionsData,
  setSectionsData
}: {
  titles: string[],
  setTitles: Function,
  sectionsData: SectionsData,
  setSectionsData: Function
}) => {
  const handleClick = () => {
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

    // Add new section to sectionsData.
    const newSection = {
      [`${name} ${counter}`]: {
        sectionType: 'multiple choice',
        sectionContent: { question: '', options: ['Option 1'], correct_answer: 'Option 1' },
        adaptiveData: { type: 'none', next_question: 'End' }
      }
    };
    setSectionsData({ ...sectionsData, ...newSection });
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