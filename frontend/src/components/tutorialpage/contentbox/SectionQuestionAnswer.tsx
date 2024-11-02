import { Box, Typography } from "@mui/material";

import MultipleChoiceSection from "./sectiontypes/MultipleChoiceSection";
import SectionTypeDropdown from "./SectionTypeDropdown";
import ContentSection from "./sectiontypes/content/ContentSection";

import { SectionContent, SectionHotspot, SectionMultipleChoice } from "@/types";
import HotSpotSection from "./sectiontypes/hotspots/HotspotSection";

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
      <Box id="ite-me" sx={{ padding: '2em 0' }}>
        {getSectionType()}
      </Box>
    </>
  )
}

export default SectionQuestionAnswer;