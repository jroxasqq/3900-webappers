import { useEffect, useState } from "react";
import { Box, Button } from "@mui/material";

import Sidebar from "./Sidebar";
import SidebarTextItem from "./sidebar/SidebarTextItem";
import ContentBox from "./ContentBox";
import AddSidebarItem from "./sidebar/AddSidebarItem";
import AdaptiveDropdowns from "./contentbox/AdaptiveDropdowns";
import SectionQuestionAnswer from "./contentbox/SectionQuestionAnswer";

import { AdaptiveData, SectionsData } from "@/types";

const CreateContentTabPanel = () => {
  const [titles, setTitles] = useState(['Untitled Section']);
  const [selected, setSelected] = useState(titles[0]);
  const [sectionType, setSectionType] = useState('');
  const [sectionContent, setSectionContent] = useState({});
  const [adaptiveData, setAdaptiveData] = useState({} as AdaptiveData);
  const [sectionsData, setSectionsData] = useState({} as SectionsData);


  useEffect(() => {
    if (selected in sectionsData) {
      // Restore section data (multiple choice options, adaptive pathway type etc.) when switching
      // out sections in tutorial creation.
      setSectionType(sectionsData[selected].sectionType);
      setSectionContent(sectionsData[selected].sectionContent);
      setAdaptiveData(sectionsData[selected].adaptiveData);
    } else {
      // If a section hasn't been modified, set it to a default section.
      // Default section is a multiple choice question with a single option, that is set as the answer,
      // and the adaptive pathway is none with this being set as the last section for the tutorial.
      setSectionType('multiple choice');
      setSectionContent({ question: '', options: ['Option 1'], answer: 'Option 1' });
      setAdaptiveData({ type: 'none', next_question: 'End' });
    }
  }, [selected]);

  const handleSave = () => {
    const newSection = {
      [selected]: {
        sectionType,
        sectionContent,
        adaptiveData
      }
    };
    setSectionsData({ ...sectionsData, ...newSection });
  };

  useEffect(() => {
    console.log(sectionsData);
  }, [sectionsData]);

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
          titles={titles}
          setTitles={setTitles}
          sectionsData={sectionsData}
          setSectionsData={setSectionsData}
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
            adaptiveData={adaptiveData as AdaptiveData}
            setAdaptiveData={setAdaptiveData}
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