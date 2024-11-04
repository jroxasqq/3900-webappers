import { Box, Typography } from "@mui/material";

import MultipleChoiceSection from "./sectiontypes/MultipleChoiceSection";
import SectionTypeDropdown from "./SectionTypeDropdown";
import ContentSection from "./sectiontypes/content/ContentSection";

import { SectionContent, SectionHotspot, SectionMultipleChoice } from "@/types";
import HotSpotSection from "./sectiontypes/HotspotSection";

type SectionQuestionAnswerProps = {
  sectionType: string,
  setSectionType: (_: string) => void,
  sectionContent: object,
  setSectionContent: (_: object) => void;
}

/**
 * A component for displaying a section according to type
 */
const SectionQuestionAnswer: React.FC<SectionQuestionAnswerProps> = ({
  sectionType,
  setSectionType,
  sectionContent,
  setSectionContent
}) => {
  const getSectionType = () => {
    switch (sectionType) {
      case 'multiple choice':
        return <MultipleChoiceSection
          sectionContent={sectionContent as SectionMultipleChoice}
          setSectionContent={setSectionContent}
        />
      case 'content':
        return <ContentSection
          sectionContent={sectionContent as SectionContent}
          setSectionContent={setSectionContent}
        />
      case 'hotspot':
        return <HotSpotSection
          sectionContent={sectionContent as SectionHotspot}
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