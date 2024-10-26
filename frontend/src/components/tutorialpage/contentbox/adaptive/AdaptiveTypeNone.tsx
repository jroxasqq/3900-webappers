import { useEffect, useState } from "react";
import { MenuItem, Select } from "@mui/material";
import { AdaptiveDataNone, SectionsData } from "@/types";

const AdaptiveTypeNone = ({
  selected,
  titles,
  adaptiveData,
  setAdaptiveData,
  sectionsData
}: {
  selected: string,
  titles: string[],
  adaptiveData: AdaptiveDataNone,
  setAdaptiveData: Function,
  sectionsData: SectionsData
}) => {
  const [nextQuestion, setNextQuestion] = useState(adaptiveData.on_next || 'End');

  useEffect(() => {
    const selectedAdaptiveData = (sectionsData[selected].adaptiveData as AdaptiveDataNone);
    setNextQuestion(selectedAdaptiveData.on_next);
  }, [selected]);

  useEffect(() => {
    setAdaptiveData({
      type: adaptiveData.type,
      on_next: nextQuestion
    });
  }, [nextQuestion]);

  const getContentId = (title: string) => {
    for (const id of Object.keys(sectionsData))
      if (sectionsData[id].sectionTitle === title)
        return id;

    // If not found, it must be 'End';
    return 'End';
  }

  const handleChange = (e: { target: { value: string; }; }) =>
    setNextQuestion(getContentId(e.target.value));

  const getValue = () => {
    const isValid = sectionsData[nextQuestion] && titles.includes(sectionsData[nextQuestion].sectionTitle);
    const isEnd = nextQuestion === 'End'
    return (!isValid || isEnd)
      ? 'End'
      : sectionsData[nextQuestion].sectionTitle
  }

  return (
    <Select
      sx={{ width: '35%' }}
      id='pathway-type-select'
      value={getValue()}
      onChange={handleChange}
    >
      {titles.map(title => (
        <MenuItem value={title} key={title}>{title}</MenuItem>
      ))}
    </Select>
  )
}

export default AdaptiveTypeNone;