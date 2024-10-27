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
import { fetchContent, setOrderTitles } from "@/src/fetchHelpers";

const CreateContentTabPanel = ({ tutorialId }: { tutorialId: string }) => {
  const [titles, setTitles] = useState<string[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [sectionTitle, setSectionTitle] = useState<string>("");
  const [sectionType, setSectionType] = useState<string>("");
  const [sectionContent, setSectionContent] = useState({});
  const [adaptiveData, setAdaptiveData] = useState({} as AdaptiveData);
  const [sectionsData, setSectionsData] = useState({} as SectionsData);

  // Retreive the tutorial if it already exists, so we can edit it.
  useEffect(() => {
    fetchContent(tutorialId, setSectionsData);
  }, []);

  useEffect(() => {
    if (Object.keys(sectionsData).length !== 0) {
      const newTitles = [];
      for (const id of Object.keys(sectionsData))
        newTitles.push(sectionsData[id].sectionTitle);
      setOrderTitles(tutorialId, sectionsData, setTitles);
    }
  }, [sectionsData]);

  useEffect(() => {
    if (selected) {
      setSectionTitle(sectionsData[selected].sectionTitle);
      setSectionType(sectionsData[selected].sectionType);
      setSectionContent(sectionsData[selected].sectionContent);
      setAdaptiveData(sectionsData[selected].adaptiveData);
    }
  }, [selected]);

  useEffect(() => console.log(sectionsData), [sectionsData]);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        gap: "3em",
        padding: "3em 1.5em",
      }}
    >
      <Sidebar>
        {Object.keys(sectionsData).map((s) => (
          <SidebarTextItem
            tutorialId={tutorialId}
            sectionId={s}
            section={sectionsData[s]}
            selected={selected}
            setSelected={setSelected}
            sectionsData={sectionsData}
            setSectionsData={setSectionsData}
            role="educator"
            key={s}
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
      {selected && (
        <ContentBox
          tutorialId={tutorialId}
          selected={selected}
          role="educator"
          titles={titles}
          setSectionTitle={setSectionTitle}
          sectionsData={sectionsData}
          setSectionsData={setSectionsData}
        >
          <SectionQuestionAnswer
            sectionType={sectionType}
            setSectionType={setSectionType}
            sectionContent={sectionContent}
            setSectionContent={setSectionContent}
          />
          <AdaptiveDropdowns
            selected={selected}
            titles={titles}
            sectionType={sectionType}
            sectionContent={sectionContent}
            adaptiveData={adaptiveData as AdaptiveData}
            setAdaptiveData={setAdaptiveData}
            sectionsData={sectionsData}
          />
          <SaveContent
            tutorialId={tutorialId}
            selected={selected}
            sectionTitle={sectionTitle}
            sectionType={sectionType}
            sectionContent={sectionContent}
            adaptiveData={adaptiveData}
            sectionsData={sectionsData}
            setSectionsData={setSectionsData}
          />
        </ContentBox>
      )}
    </Box>
  );
};

export default CreateContentTabPanel;
