"use client";

import { Hotspot, HotspotRequest, MCQ, MCQRequest } from "@/types";
import { Box, Button, Typography } from "@mui/material";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import ImageMapper, { CustomArea, Map } from "react-img-mapper";

const MARKER_WIDTH = 10;

interface StudentHotspotSectionProps {
  currSection: Hotspot;
  setResponseData: Function;
}

export const StudentHotspotSection: React.FC<StudentHotspotSectionProps> = ({
  currSection,
  setResponseData,
}) => {
  // responsive rendering of image mapper
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [questionMap, setQuestionMap] = useState<Map | null>(null);
  const img = new Image();
  img.src = currSection.image_url;
  img.onload = () => {
    if (containerRef.current) {
      setHeight((img.height / img.width) * containerRef.current["offsetWidth"]);
    } else {
      setHeight((img.height / img.width) * width);
    }
  };

  useEffect(() => {
    if (containerRef.current) {
      let containerWidth = containerRef.current["offsetWidth"];
      let containerHeight = containerRef.current["offsetHeight"];
      if (containerWidth / containerHeight !== img.width / img.height) {
        setWidth((img.width / img.height) * containerHeight);
      } else {
        setWidth(containerWidth);
      }
    }
  }, [containerRef.current, questionMap, width, height, img.src]);

  console.log(currSection);
  // make answer area transparent
  useEffect(() => {
    for (const area of currSection.map.areas) {
      area.preFillColor = "#00000000";
      area.strokeColor = "#00000000";
    }
    setQuestionMap(currSection.map);
  }, []);

  const [hover, setHover] = useState<string>("");
  const [answer, setAnswer] = useState<string>("");

  // check if the clicked area is th answer area
  const checkAnswer = (
    area: CustomArea,
    _: number,
    e: React.MouseEvent<HTMLElement>
  ) => {};

  useEffect(() => {
    console.log(hover);
    for (const area of currSection.map.areas) {
      area.preFillColor = "#00000000";
      area.strokeColor = "#00000000";
    }
    const answerRegion = currSection.map.areas.find((a) => a.id === answer);
    if (answerRegion) {
      answerRegion.preFillColor = "#8d5dd78c";
      answerRegion.strokeColor = "#8d5dd7";
    }
    setQuestionMap(currSection.map);
  }, [answer]);

  useEffect(() => {
    setResponseData((prevResponseData: HotspotRequest) => {
      return {
        time_taken: 0, // TODO: fix
        answer,
        attempt: prevResponseData.attempt || 1,
      };
    });
  }, [answer]);

  return (
    <>
      <Typography sx={{ fontWeight: "bold", my: "10px" }}>
        {currSection.question}
      </Typography>
      <Typography variant="body1">
        Click on the image to mark your answer.
      </Typography>

      {/* Hotspot Image */}
      {questionMap && (
        <Box
          ref={containerRef}
          style={{
            width: "100%",
            minWidth: 500,
            height: height,
            maxHeight: "60vh",
            position: "relative",
          }}
        >
          <ImageMapper
            src={currSection.image_url}
            map={questionMap}
            responsive={true}
            parentWidth={width}
            rerenderProps={["map"]}
            onClick={(area) => setAnswer(area.id ?? "")}
          />
        </Box>
      )}
    </>
  );
};
