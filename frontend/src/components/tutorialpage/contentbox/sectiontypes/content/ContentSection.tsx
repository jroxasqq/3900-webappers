import { Box, Button } from "@mui/material"
import TextEditor from "./TextEditor";
import { useState } from "react";
import { SectionContent } from "@/types";

/**
 * A component for editing "content" type section
 */
const ContentSection: React.FC<{
  sectionContent: SectionContent,
  setSectionContent: (_: SectionContent) => void,
}> = ({
  sectionContent,
  setSectionContent,
}) => {
    const [editing, setEditing] = useState(true);

    const toggleEditing = () => {
      setEditing(!editing);
    }

    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'end' }}>
        {editing ?
          <Button onClick={toggleEditing}>Preview</Button>
          :
          <Button onClick={toggleEditing}>Continue Editing</Button>
        }
        <TextEditor editable={editing} sectionContent={sectionContent} setSectionContent={setSectionContent} />
      </Box>
    )
  }

export default ContentSection;