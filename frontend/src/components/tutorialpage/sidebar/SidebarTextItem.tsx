import { useState } from "react";
import { Box, IconButton, MenuItem, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import { sectionData, SectionsData } from "@/types";
import ContentDeleteModal from "./ContentDeleteModal";
import { editTutorial } from "@/src/helpers/apiHelpers";

type SidebarTextItemProps = {
  tutorialId?: string;
  sectionId: string;
  section: sectionData;
  selected: string;
  setSelected: (_: string) => void;
  sectionsData?: SectionsData;
  setSectionsData?: (_: SectionsData) => void;
  role?: string;
};

/**
 * A button for adding a section to a tutorial
 */
const SidebarTextItem: React.FC<SidebarTextItemProps> = ({
  tutorialId,
  sectionId,
  section,
  selected,
  setSelected,
  sectionsData,
  setSectionsData,
  role = "student",
}) => {
  const [openDelete, setOpenDelete] = useState(false);

  // reorder sectionsData using array of section Ids
  const reorder = (order: string[]) => {
    const newSectionsData: SectionsData = {};
    if (!sectionsData || !setSectionsData || !tutorialId) return;
    for (const id of order) {
      if (sectionsData.hasOwnProperty(id)) {
        newSectionsData[id] = sectionsData[id];
      }
    }
    setSectionsData(newSectionsData);
    const body = {
      order,
    };
    editTutorial(tutorialId, body);
  };

  const moveUp = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (!sectionsData || !setSectionsData) return;

    // get current content order and current position of section
    const order = Object.keys(sectionsData);
    const currPos = order.indexOf(sectionId);

    // return if first element
    if (currPos === 0) return;

    // swap section and section before it
    order[currPos] = order[currPos - 1];
    order[currPos - 1] = sectionId;

    // perform reorder using new order
    reorder(order);
  };

  const moveDown = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (!sectionsData || !setSectionsData) return;

    // get current content order and current position of section
    const order = Object.keys(sectionsData);
    const currPos = order.indexOf(sectionId);

    // return if last element
    if (currPos === order.length - 1) return;

    // swap section and section after it
    order[currPos] = order[currPos + 1];
    order[currPos + 1] = sectionId;

    // perform reorder using new order
    reorder(order);
  };

  return (
    <>
      <MenuItem
        sx={{
          backgroundColor: selected === sectionId ? "lightgray" : "white",
          padding: "0.8em 0 0.8em 1.5em",
          justifyContent: "space-between",
        }}
        onClick={() => setSelected(sectionId)}
      >
        <Typography noWrap>{section.sectionTitle}</Typography>
        {role === "educator" &&
        sectionsData &&
        Object.keys(sectionsData).length > 1 ? (
          <Box sx={{ display: "flex", justifyContent: "end" }}>
            {Object.keys(sectionsData)[0] != sectionId && (
              <IconButton onClick={moveUp}>
                <KeyboardArrowUpIcon />
              </IconButton>
            )}
            {Object.keys(sectionsData).at(-1) != sectionId && (
              <IconButton onClick={moveDown}>
                <KeyboardArrowDownIcon />
              </IconButton>
            )}
            <IconButton>
              <Close
                onClick={(e) => {
                  e.stopPropagation();
                  setOpenDelete(true);
                }}
              />
            </IconButton>
            {openDelete && (
              <ContentDeleteModal
                tutorialId={tutorialId}
                sectionId={sectionId}
                section={section}
                sectionsData={sectionsData}
                setSectionsData={setSectionsData}
                setSelected={setSelected}
                open={openDelete}
                closeModal={() => setOpenDelete(false)}
              />
            )}
          </Box>
        ) : (
          <></>
        )}
      </MenuItem>
      <hr />
    </>
  );
};

export default SidebarTextItem;
