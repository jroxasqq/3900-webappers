import { Box, Button } from "@mui/material"
import TextEditor from "./TextEditor";
import { useState } from "react";

const ContentSection: React.FC<{
  role: string;
  sectionContent: any;
  setSectionContent: Function;
}> = ({
  role,
  sectionContent,
  setSectionContent,
}) => {
    const [editing, setEditing] = useState(true);

    const toggleEditing = () => {
      setEditing(!editing);
    }

    return (
      ((role === 'educator') ?
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end' }}>
          {editing ?
            <Button onClick={toggleEditing}>Preview</Button>
            :
            <Button onClick={toggleEditing}>Continue Editing</Button>
          }
          <TextEditor editable={editing} sectionContent={sectionContent} setSectionContent={setSectionContent} />
        </Box>
        :
        <>
          <TextEditor editable={false} sectionContent={sectionContent} setSectionContent={setSectionContent} />
        </>
      )
    )
  }

export default ContentSection;