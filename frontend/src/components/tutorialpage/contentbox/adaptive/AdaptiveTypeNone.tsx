import { SetStateAction, useEffect, useState } from "react";
import { MenuItem, Select } from "@mui/material";
import { AdaptiveDataNone, SectionsData } from "@/types";

const AdaptiveTypeNone = ({
  titles,
  adaptiveData,
  setAdaptiveData,
  sectionsData
}: {
  titles: string[],
  adaptiveData: AdaptiveDataNone,
  setAdaptiveData: Function,
  sectionsData: SectionsData
}) => {
  const [nextQuestion, setNextQuestion] = useState(adaptiveData.on_next || 'End');

  useEffect(() => setNextQuestion(adaptiveData.on_next), [adaptiveData.on_next]);

  useEffect(() => {
    setAdaptiveData({
      type: adaptiveData.type,
      on_next: nextQuestion
    });
  }, [nextQuestion]);

  const getTitle = (contentId: string) => {
    for (const sectionTitle of Object.keys(sectionsData))
      if (sectionsData[sectionTitle].contentId === contentId && titles.includes(sectionTitle))
        return sectionTitle;

    // Otherwise not found, set as end.
    return 'End';
  }

  const handleChange = (e: { target: { value: string; }; }) => {
    if (e.target.value === 'End')
      setNextQuestion('End');
    else
      setNextQuestion(sectionsData[e.target.value].contentId);
  }

  return (
    <Select
      sx={{ width: '35%' }}
      id='pathway-type-select'
      value={getTitle(nextQuestion)}
      onChange={handleChange}
    >
      {titles.map(title => (
        <MenuItem value={title} key={title}>{title}</MenuItem>
      ))}
    </Select>
  )
}

export default AdaptiveTypeNone;