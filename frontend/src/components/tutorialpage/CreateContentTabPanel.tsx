import { Box } from "@mui/material";

import Sidebar from "./Sidebar";
import SidebarTextItem from "./sidebar/SidebarTextItem";
import ContentBox from "./ContentBox";
import { useState } from "react";
import AddSidebarItem from "./sidebar/AddSidebarItem";

const CreateContentTabPanel = () => {
  const [titles, setTitles] = useState(['Untitled Section']);
  const [selected, setSelected] = useState(titles[0]);

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'row',
      gap: '3em',
      padding: '3em 1.5em'
    }}>
      <Sidebar>
        {titles.map(t => (
          <SidebarTextItem title={t} selected={selected} setSelected={setSelected} key={t} />
        ))}
        <AddSidebarItem titles={titles} setTitles={setTitles} />
      </Sidebar>
      <ContentBox title={selected} role='educator' titles={titles} setSelected={setSelected}>~content~</ContentBox>
    </Box>
  )
}

export default CreateContentTabPanel;