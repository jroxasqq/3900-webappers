import { Box } from "@mui/material";

import Sidebar from "./Sidebar";
import SidebarTextItem from "./SidebarTextItem";
import ContentBox from "./ContentBox";
import { useState } from "react";

const CreateContentTabPanel = () => {
  const [selected, setSelected] = useState('1.1 Introduction');

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'row',
      gap: '3em',
      padding: '3em 1.5em'
    }}>
      <Sidebar>
        <SidebarTextItem text='1.1 Introduction' selected={selected} setSelected={setSelected} />
        <SidebarTextItem text='1.2 Short Answer' selected={selected} setSelected={setSelected} />
        <SidebarTextItem text='1.3 Multiple Choice' selected={selected} setSelected={setSelected} />
        <SidebarTextItem text='1.3.1 Chemical Reactions' selected={selected} setSelected={setSelected} />
      </Sidebar>
      <ContentBox title={selected}>~content~</ContentBox>
    </Box>
  )
}

export default CreateContentTabPanel;