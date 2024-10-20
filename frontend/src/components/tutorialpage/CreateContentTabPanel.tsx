import { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";

import Sidebar from "./Sidebar";
import SidebarTextItem from "./sidebar/SidebarTextItem";
import ContentBox from "./ContentBox";
import AddSidebarItem from "./sidebar/AddSidebarItem";
import AdaptiveDropdowns from "./contentbox/AdaptiveDropdowns";
import SectionQuestionAnswer from "./contentbox/SectionQuestionAnswer";

const CreateContentTabPanel = () => {
  const [titles, setTitles] = useState(['Untitled Section']);
  const [selected, setSelected] = useState(titles[0]);
  const [sectionType, setSectionType] = useState('');
  const [sectionContent, setSectionContent] = useState({});

  const handleSave = () => {
    const data = {
      title: selected,
      type: sectionType,
      ...sectionContent
    };
    console.log(data);
  };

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
        <SectionQuestionAnswer
          sectionType={sectionType}
          setSectionType={setSectionType}
          sectionContent={sectionContent}
          setSectionContent={setSectionContent}
        />
        {(sectionType !== 'content')
          ? <AdaptiveDropdowns
            selected={selected}
            titles={titles}
            sectionContent={sectionContent}
          />
          : <></>
        }
        <Button
          sx={{
            width: 'fit-content',
            marginTop: '2em'
          }}
          variant='contained'
          onClick={handleSave}
        >
          Save
        </Button>
      </ContentBox>
    </Box>
  )
}

export default CreateContentTabPanel;