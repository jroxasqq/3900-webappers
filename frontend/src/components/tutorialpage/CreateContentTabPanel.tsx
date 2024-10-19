import { Box, Button } from "@mui/material";

import Sidebar from "./Sidebar";
import SidebarTextItem from "./sidebar/SidebarTextItem";
import ContentBox from "./ContentBox";
import { useState } from "react";
import AddSidebarItem from "./sidebar/AddSidebarItem";
import SectionTypeDropdown from "./contentbox/SectionTypeDropdown";
import MultipleChoiceSection from "./contentbox/MultipleChoiceSection";

const CreateContentTabPanel = () => {
  const [titles, setTitles] = useState(['Untitled Section']);
  const [selected, setSelected] = useState(titles[0]);
  const [sectionType, setSectionType] = useState('');

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'row',
      gap: '3em',
      padding: '3em 1.5em'
    }}>
      <Sidebar>
        {titles.map(t => (
          <SidebarTextItem
            title={t}
            selected={selected}
            setSelected={setSelected}
            titles={titles}
            setTitles={setTitles}
            role='educator'
            key={t}
          />
        ))}
        <AddSidebarItem
          titles={titles}
          setTitles={setTitles}
        />
      </Sidebar>
      <ContentBox
        title={selected}
        role='educator'
        titles={titles}
        setSelected={setSelected}
      >
        <SectionTypeDropdown setSectionType={setSectionType} />
        <Box sx={{ padding: '2em 0' }}>
          {sectionType === 'multiple-choice'
            ? <MultipleChoiceSection role='educator' />
            : <></>
          }
        </Box>
        <Button sx={{ width: 'fit-content' }} variant='contained'>Save</Button>
      </ContentBox>
    </Box>
  )
}

export default CreateContentTabPanel;