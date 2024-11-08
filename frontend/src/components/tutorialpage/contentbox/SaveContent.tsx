import { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import axios from "axios";

import { AdaptiveData, SectionsData } from "@/types";
import config from "@/src/config.json";
import { fetchFormattedContent } from "@/src/helpers/apiHelpers";

type SaveContentProps = {
  tutorialId: string;
  selected: string;
  sectionTitle: string;
  sectionType: string;
  sectionContent: object;
  adaptiveData: AdaptiveData;
  setSectionsData: (_: SectionsData) => void;
};

/**
 * An button for saving a tutorial section
 */
const SaveContent: React.FC<SaveContentProps> = ({
  tutorialId,
  selected,
  sectionTitle,
  sectionType,
  sectionContent,
  adaptiveData,
  setSectionsData,
}) => {
  const [savedMessage, setSavedMessage] = useState("");

  const handleSave = async () => {
    try {
      const auth = {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      };

      const body = {
        type: sectionType,
        title: sectionTitle,
        ...sectionContent,
        adaptive_pathway: adaptiveData,
      };

      // Update content data in the backend.
      await axios.put(
        `${config.BASE_URL}/api/tutorial/${tutorialId}/content/${selected}`,
        body,
        auth
      );

      fetchFormattedContent(tutorialId, setSectionsData);
    } catch (error) {
      console.log(error);
    }
    setSavedMessage("Changes saved");
  };

  useEffect(() => {
    setSavedMessage("Any changes made are unsaved");
  }, [sectionType, sectionContent, adaptiveData]);

  return (
    <Box
      sx={{
        marginTop: "2em",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: "1em",
      }}
    >
      <Button
        sx={{
          width: "fit-content",
        }}
        variant="contained"
        onClick={handleSave}
      >
        Save
      </Button>
      <Typography sx={{ color: savedMessage === "Changes saved" ? "green" : "red" }}>
        {savedMessage}
      </Typography>
    </Box>
  );
};

export default SaveContent;
