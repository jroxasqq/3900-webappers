import { useEffect, useState } from "react";
import { Box } from "@mui/material";

import Sidebar from "./Sidebar";
import SidebarTextItem from "./sidebar/SidebarTextItem";
import ContentBox from "./ContentBox";
import AddSidebarItem from "./sidebar/AddSidebarItem";
import AdaptiveDropdowns from "./contentbox/AdaptiveDropdowns";
import SectionQuestionAnswer from "./contentbox/SectionQuestionAnswer";

import { AdaptiveData, SectionsData } from "@/types";
import SaveContent from "./contentbox/SaveContent";
import { fetchContent } from "@/src/fetchHelpers";

const CreateContentTabPanel = ({ tutorialId }: { tutorialId: string }) => {
  const [titles, setTitles] = useState([]);
  const [selected, setSelected] = useState('');
  const [contentId, setContentId] = useState('');
  const [sectionType, setSectionType] = useState('');
  const [sectionContent, setSectionContent] = useState({});
  const [adaptiveData, setAdaptiveData] = useState({} as AdaptiveData);
  const [sectionsData, setSectionsData] = useState({} as SectionsData);

  // Retreive of a tutorial if it already exists so we edit it.
  useEffect(() => {
    fetchContent(tutorialId, setSectionsData);
  }, []);

  useEffect(() => {
    if (selected in sectionsData) {
      // Restore section data (multiple choice options, adaptive pathway type etc.) when switching
      // out sections in tutorial creation.
      setSectionType(sectionsData[selected].sectionType);
      setSectionContent(sectionsData[selected].sectionContent);
      setAdaptiveData(sectionsData[selected].adaptiveData);
      setContentId(sectionsData[selected].contentId);
    } else {
      // If a section hasn't been modified, set it to a default section.
      // Default section is a multiple choice question with a single option, that is set as the answer,
      // and the adaptive pathway is none with this being set as the last section for the tutorial.
      setSectionType('multiple choice');
      setSectionContent({ question: '', options: ['Option 1'], correct_answer: 'Option 1' });
      setAdaptiveData({ type: 'none', on_next: 'End' });
    }
  }, [selected]);

  useEffect(() => console.log(sectionsData), [sectionsData]);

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
            sectionsData={sectionsData}
            setSectionsData={setSectionsData}
            role='educator'
            key={t}
          />
        ))}
        <AddSidebarItem
          tutorialId={tutorialId}
          titles={titles}
          setTitles={setTitles}
          sectionsData={sectionsData}
          setSectionsData={setSectionsData}
        />
      </Sidebar>
      {selected && <ContentBox
        title={selected}
        role='educator'
        titles={titles}
        setSelected={setSelected}
        sectionsData={sectionsData}
        setSectionsData={setSectionsData}
      >
        <SectionQuestionAnswer
          sectionType={sectionType}
          setSectionType={setSectionType}
          sectionContent={sectionContent}
          setSectionContent={setSectionContent}
        />
        {(sectionType !== 'content') &&
          <AdaptiveDropdowns
            selected={selected}
            titles={titles}
            sectionContent={sectionContent}
            adaptiveData={adaptiveData as AdaptiveData}
            setAdaptiveData={setAdaptiveData}
            sectionsData={sectionsData}
          />
        }
        <SaveContent
          selected={selected}
          contentId={contentId}
          sectionType={sectionType}
          sectionContent={sectionContent}
          adaptiveData={adaptiveData}
          sectionsData={sectionsData}
          setSectionsData={setSectionsData}
        />
      </ContentBox>
      }
    </Box>
  )
}

export default CreateContentTabPanel;