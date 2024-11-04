import ImageUploadButtton from "@/src/components/forms/ImageUploadButton";
import { SectionHotspot } from "@/types";
import { Box, Button, Input, Typography } from "@mui/material";
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import ImageMapper, { Map, MapAreas } from 'react-img-mapper';
import { v4 as uuidv4 } from 'uuid';

/**
 * An input form for creating and editing hotspot sections
 */
const HotSpotSection: React.FC<{
  sectionContent: SectionHotspot,
  setSectionContent: (_: SectionHotspot) => void,
}> = ({
  sectionContent,
  setSectionContent,
}) => {
  // Hotspot Question object fields
  const [map, setMap] = useState<Map>(
    {
      name: 'answer_map',
      areas:
      [
        {
          "id": uuidv4(),
          "shape": "poly",
          "preFillColor": "#ea0b3c8c",
          "strokeColor": "#ea0b3c",
          "coords": [],
        },
      ],
    }
  );
  const [question, setQuestion] = useState(sectionContent.question ?? "");
  const [imageURL, setImageURL] = useState(sectionContent.image_url ?? "");
  const [answerRegion, setAnswerRegion] = useState(sectionContent.answer_region ?? "");

  // load in existing map if it exists
  useEffect(() => {
    if (Object.hasOwn(sectionContent, 'map') && JSON.stringify(sectionContent.map) !== JSON.stringify(map)) {
      const fetchedMap = JSON.parse(JSON.stringify(sectionContent.map));
      for (const i in sectionContent.map.areas) {
        fetchedMap.areas[i].coords = [...sectionContent.map.areas[i].coords];
      }
      setMap({...fetchedMap});
    }
  }, []);

  // when changes are made, update sectionContent
  useEffect(() => {
    // set stroke colour of each region
    const unselectedMap = {...map};
    for (const area of unselectedMap.areas) {
      area.strokeColor = area.preFillColor?.slice(0, -2);
    }
    setSectionContent({ question, image_url: imageURL, map: {...unselectedMap}, answer_region: answerRegion})
  }, [ map, imageURL, question, answerRegion]);

  // responsive rendering of image mapper
  const containerRef = useRef(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [imageError, setImageError] = useState("");
  const img = new Image();
  img.src = imageURL;

  useEffect(() => {
    img.src = imageURL;
    if (containerRef.current) {
      const width = containerRef.current['offsetWidth']
      if (width/containerRef.current['offsetHeight'] !== img.width/img.height) {
        setWidth(img.width/img.height * containerRef.current['offsetHeight']);
      } else {
        setWidth(width);
      }
    }
    img.onload = () => {
      setImageError("")
      if (containerRef.current) {
        setHeight(img.height/img.width * containerRef.current['offsetWidth']);
      } else {
        setHeight(img.height/img.width * width);
      }
    };
    img.onerror = () => {
      if (imageURL) {
        setImageError("Please enter a valid image address.");
      }
    };
  }, [containerRef, width, height, img.src, imageURL]);

  const [selected, setSelected] = useState<string|null>(null);

  const getSelected = () => {
    return map.areas.find(a => a.id === selected);
  }

  const addRegion = () => {
    const newRegion = {
      "id": uuidv4(),
      "shape": "poly",
      "preFillColor": "#ea0b3c8c",
      "strokeColor": "#ea0b3c",
      "coords": [],
    }
    map.areas.push(newRegion);
    setMap({...map});
    setSelected(newRegion.id);
  }

  // add black outline to selected region
  const updateSelected = (area: MapAreas) => {
    setSelected(area.id ?? null);
    for (const area of map.areas) {
      area.strokeColor = area.preFillColor?.slice(0, -2);
    }
    const region = getSelected();
    if (region) {
      region.strokeColor = "#000000";
    }
    setMap({...map});
  }

  // add a point to the selected region
  const addCoord = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const region = getSelected();
    if (region) {
      region.coords = region.coords.concat([
        (e.clientX - rect.left)/rect.width * img.width,
        (e.clientY - rect.top)/rect.height * img.height
      ]);
      setMap({...map});
    } else {
      setSelected(null);
    }
  }

  // delete region
  const deleteRegion = () => {
    if (map) {
      map.areas = map.areas.filter(a => a.id != selected);
      setMap({...map});
      setSelected(null);
    }
  }

  // set answer region
  const updateAnswerRegion = () => {
    setAnswerRegion(selected ?? "");
    for (const area of map.areas) {
      area.preFillColor = "#ea0b3c8c";
      area.strokeColor = "#ea0b3c";
    }
    const region = getSelected();
    if (region) {
      region.preFillColor = "#56bf768c";
      region.
      strokeColor = "#000000";
    }
    setMap({...map})
  }

  return (
    <>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, textAlign: 'center', marginBottom: 3 }}>
        <Input
          sx={{
            width: '100%',
            fontSize: '1em',
          }}
          placeholder='Type the question here'
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
        <>
          <Input
            sx={{
              width: '100%',
              fontSize: '1em',
            }}
            placeholder="ImageURL"
            value={imageURL}
            onChange={(e) => setImageURL(e.target.value)}
          />
          <Typography> or </Typography>
          <ImageUploadButtton setImage={setImageURL} setError={setImageError} />
        </>
        </Box>
      {imageError && <Typography color='error'>{imageError}</Typography>}
      {(imageURL && !imageError) &&
        <>
          <Typography variant="h6">Click to add points to region. The green region is the selected answer.</Typography>
          <Button onClick={addRegion}>Add Region</Button>
          {selected &&
            <>
              <Button onClick={updateAnswerRegion}>Set as answer</Button>
              <Button onClick={deleteRegion}>Delete Region</Button>
            </>
          }
          <Box ref={containerRef} style={{ width: '100%', minWidth: 500, height: height, maxHeight: '60vh' }}>
            <ImageMapper
              src={imageURL}
              map={map}
              responsive={true}
              parentWidth={width}
              rerenderProps={['map']}
              onImageClick={addCoord}
              onClick={updateSelected}
              active={false}
            />
          </Box>
        </>
      }
    </>
    )
  }

export default HotSpotSection;