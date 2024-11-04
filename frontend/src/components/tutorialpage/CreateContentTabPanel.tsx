import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import dayjs from "dayjs";

import Sidebar from "./Sidebar";
import SidebarTextItem from "./sidebar/SidebarTextItem";
import ContentBox from "./ContentBox";
import AddSidebarItem from "./sidebar/AddSidebarItem";
import AdaptiveDropdowns from "./contentbox/AdaptiveDropdowns";
import SectionQuestionAnswer from "./contentbox/SectionQuestionAnswer";

import { AdaptiveData, SectionsData, Tutorial } from "@/types";
import SaveContent from "./contentbox/SaveContent";
import { fetchContent, setOrderTitles } from "@/src/fetchHelpers";

/**
 * A tab panel for editing and creating tutorial sections
 */
const CreateContentTabPanel = ({ tutorial }: { tutorial: Tutorial }) => {
  const [titles, setTitles] = useState<string[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [sectionTitle, setSectionTitle] = useState<string>("");
  const [sectionType, setSectionType] = useState<string>("");
  const [sectionContent, setSectionContent] = useState({});
  const [adaptiveData, setAdaptiveData] = useState({} as AdaptiveData);
  const [sectionsData, setSectionsData] = useState({} as SectionsData);
  const hasOpened = !dayjs(tutorial.has_opened).isSame(dayjs(0));

  // Retrieve the tutorial if it already exists, so we can edit it.
  useEffect(() => {
    fetchContent(tutorial._id, setSectionsData);
  }, []);

  useEffect(() => {
    if (Object.keys(sectionsData).length !== 0) {
      const newTitles = [];
      for (const id of Object.keys(sectionsData))
        newTitles.push(sectionsData[id].sectionTitle);
      setOrderTitles(tutorial._id, sectionsData, setTitles);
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
            tutorialId={tutorial._id}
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
        {!hasOpened && <AddSidebarItem
          tutorialId={tutorial._id}
          titles={titles}
          setSectionsData={setSectionsData}
        />
        }
      </Sidebar>
      {selected && (
        <ContentBox
          tutorialId={tutorial._id}
          selected={selected}
          role={hasOpened ? 'student' : 'educator'}
          titles={titles}
          setSectionTitle={setSectionTitle}
          sectionsData={sectionsData}
          setSectionsData={setSectionsData}
        >
          {hasOpened &&
            <Typography
              sx={{
                marginBottom: '1em',
                color: 'red',
                fontSize: '1.2em'
              }}
            >
              This classroom has been opened, any changes will not be saved.
            </Typography>
          }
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
          {!hasOpened &&
            <SaveContent
              tutorialId={tutorial._id}
              selected={selected}
              sectionTitle={sectionTitle}
              sectionType={sectionType}
              sectionContent={sectionContent}
              adaptiveData={adaptiveData}
              setSectionsData={setSectionsData}
            />
          }
        </ContentBox>
      )}
    </Box>
  );
};

export default CreateContentTabPanel;
