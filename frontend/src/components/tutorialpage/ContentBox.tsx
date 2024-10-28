import { KeyboardEvent, ReactNode, useEffect, useState } from "react";
import { Box, Input, Typography } from "@mui/material";

import { SectionsData } from "@/types";
import config from "@/src/config.json";
import axios from "axios";
import { fetchContent } from "@/src/fetchHelpers";

const ContentBox = (props: {
  children: ReactNode | Iterable<ReactNode>;
  tutorialId?: string;
  selected: string;
  role: string;
  titles?: string[];
  setSectionTitle?: Function;
  sectionsData?: SectionsData;
  setSectionsData?: Function;
}) => {
  const getTitle = () => {
    if (props.sectionsData && props.selected)
      return props.sectionsData[props.selected].sectionTitle;
    return "";
  };

  // When title input is changed and 'enter' is pressed, the sidebar should be updated too.
  const handleTitleChange = async (e: KeyboardEvent<HTMLInputElement>) => {
    const titleInput = document.getElementById(
      "content-box-title"
    ) as HTMLInputElement;
    const isDuplicateTitle =
      props.titles &&
      props.titles.includes(titleInput.value.trim()) &&
      titleInput.value !== getTitle();
    if (e.key === "Enter" && !isDuplicateTitle) {
      if (props.titles && props.setSectionTitle) {
        const auth = {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        };

        const body = { title: titleInput.value };

        // Send updated title to the backend.
        await axios.put(
          `${config.BASE_URL}/api/tutorial/${props.tutorialId}/content/${props.selected}`,
          body,
          auth
        );

        if (props.tutorialId && props.setSectionsData)
          fetchContent(props.tutorialId, props.setSectionsData);

        props.setSectionTitle(titleInput.value);
      }
    } else if (e.key === "Enter" && isDuplicateTitle) {
      titleInput.value = "";
    }
  };

  useEffect(() => {
    if (props.sectionsData) {
      const titleInput = document.getElementById(
        "content-box-title"
      ) as HTMLInputElement;
      titleInput.value = props.sectionsData[props.selected].sectionTitle;
    }
  }, [props.selected]);

  return (
    <Box
      sx={{
        width: "65em",
        minHeight: "30em",
        paddingBottom: "1em",
        backgroundColor: "#8d5dd7",
        borderRadius: "0.5em",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 0 10px black",
      }}
    >
      {props.role === "student" ? (
        <Typography
          sx={{
            padding: "0.5rem 2.5rem",
            color: "white",
          }}
          variant="h5"
        >
          {getTitle()}
        </Typography>
      ) : (
        <Input
          sx={{
            margin: "0.2rem 2.5rem",
            color: "white",
            fontSize: "1.5em",
            ":before": { borderBottomColor: "#8d5dd7" },
            ":after": { borderBottomColor: "#8d5dd7" },
          }}
          id="content-box-title"
          placeholder="Title value must be unique"
          onKeyDown={handleTitleChange}
          onBlur={(e) =>
            props.setSectionTitle && props.setSectionTitle(e.target.value)
          }
        />
      )}
      <Box
        sx={{
          padding: "1rem 2.5rem",
          flexGrow: 1,
          backgroundColor: "white",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* <Typography
          sx={{ marginBottom: '2em' }}
          variant='h6'
        >
          ^ Press 'enter' to submit title change
        </Typography> */}
        {props.children}
      </Box>
    </Box>
  );
};

export default ContentBox;
