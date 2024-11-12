"use client";

import { Hotspot, HotspotRequest } from "@/types";
import { Box, Typography } from "@mui/material";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import ImageMapper, { Map } from "react-img-mapper";

interface StudentHotspotSectionProps {
  currSection: Hotspot;
  setResponseData?: (_: (prevResponseData: HotspotRequest) => HotspotRequest) => void;
  reviewResponse?: string;
  hasNoAttempts: boolean;
}

/**
 * A component for displaying hotspot questions for answering
 */
const StudentHotspotSection: React.FC<StudentHotspotSectionProps> = ({
  currSection,
  setResponseData,
  reviewResponse,
  hasNoAttempts,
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
      const containerWidth = containerRef.current["offsetWidth"];
      const containerHeight = containerRef.current["offsetHeight"];
      if (containerWidth / containerHeight !== img.width / img.height) {
        setWidth((img.width / img.height) * containerHeight);
      } else {
        setWidth(containerWidth);
      }
    }
  }, [questionMap, width, height, img.src, img.height, img.width]);

  // make answer area transparent
  useEffect(() => {
    for (const area of currSection.map.areas) {
      area.preFillColor = "#00000000";
      area.strokeColor = "#00000000";
    }
    setQuestionMap(currSection.map);
  }, [currSection.map]);

  const [answer, setAnswer] = useState<string>(reviewResponse ? reviewResponse : "");

  useEffect(() => {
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
  }, [answer, currSection.map]);

  useEffect(() => {
    if (setResponseData) {
      setResponseData((prevResponseData: HotspotRequest) => {
        return {
          time_taken: 1,
          response: answer,
          attempt: prevResponseData.attempt || 1,
        };
      });
    }
  }, [answer, setResponseData]);

  // When attempts run out, show the correct region in green and user's answer.
  useEffect(() => {
    if (hasNoAttempts) {
      const newMap = { ...currSection.map };
      const userRegion = newMap.areas.find((a) => a.id === answer);
      const correctRegion = newMap.areas.find((a) => a.id === currSection.answer_region);
      if (correctRegion && userRegion) {
        userRegion.preFillColor = "#F080808C";
        correctRegion.preFillColor = "#90EE908C";
      }
      setQuestionMap(newMap);
    }
  }, [hasNoAttempts, answer, currSection.answer_region, currSection.map]);

  return (
    <Box>
      <Typography sx={{ fontWeight: "bold", my: "10px" }}>{currSection.question}</Typography>
      <Typography variant="body1" sx={{ paddingBottom: 2 }}>Click on the image to mark your answer.</Typography>

      {/* Hotspot Image */}
      {questionMap && (
        <Box
          ref={containerRef}
          style={{
            width: "100%",
            minWidth: 500,
            height: height,
            maxHeight: "60vh",
            display: 'flex',
            justifyContent: 'center'
          }}
        >
          <ImageMapper
            src={currSection.image_url}
            map={questionMap}
            responsive={true}
            parentWidth={width}
            rerenderProps={["map"]}
            onClick={(area) => setAnswer(area.id ?? "")}
            disabled={hasNoAttempts}
          />
        </Box>
      )}
    </Box>
  );
};

export default StudentHotspotSection;
