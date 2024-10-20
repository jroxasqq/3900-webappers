import { Box, Typography } from "@mui/material";

import MultipleChoiceSection from "./sectiontypes/MultipleChoiceSection";
import SectionTypeDropdown from "./SectionTypeDropdown";

const SectionQuestionAnswer = ({
  sectionType,
  setSectionType,
  sectionContent,
  setSectionContent
}: {
  sectionType: string,
  setSectionType: Function,
  sectionContent: Object,
  setSectionContent: Function
}) => {
  const getSectionType = () => {
    switch (sectionType) {
      case 'multiple choice':
        return <MultipleChoiceSection
          role='educator'
          sectionContent={sectionContent}
          setSectionContent={setSectionContent}
        />
      case 'content':
        return <></>
    }
  }
  return (
    <>
      <Typography sx={{ fontWeight: 'bold' }}>Question Type</Typography>
      <SectionTypeDropdown setSectionType={setSectionType} />
      <Box sx={{ padding: '2em 0' }}>
        {getSectionType()}
      </Box>
    </>
  )
}

export default SectionQuestionAnswer;