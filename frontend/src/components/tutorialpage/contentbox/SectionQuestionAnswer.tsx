import { Box, Typography } from "@mui/material";

import MultipleChoiceSection from "./sectiontypes/MultipleChoiceSection";
import SectionTypeDropdown from "./SectionTypeDropdown";
import ContentSection from "./sectiontypes/content/ContentSection";

import { SectionContent, SectionMultipleChoice } from "@/types";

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
          sectionContent={sectionContent as SectionMultipleChoice}
          setSectionContent={setSectionContent}
        />
      case 'content':
        return <ContentSection
          role='educator'
          sectionContent={sectionContent as SectionContent}
          setSectionContent={setSectionContent}
        />
    }
  }

  return (
    <>
      <Typography sx={{ fontWeight: 'bold' }}>Question Type</Typography>
      <SectionTypeDropdown sectionType={sectionType} setSectionType={setSectionType} />
      <Box sx={{ padding: '2em 0' }}>
        {getSectionType()}
      </Box>
    </>
  )
}

export default SectionQuestionAnswer;