import { useEffect, useState } from 'react';
import { MenuItem, Select } from "@mui/material";

const SectionTypeDropdown = ({ setSectionType }: { setSectionType: Function }) => {
  const [type, setType] = useState('multiple choice');

  useEffect(() => setSectionType(type), [type]);

  return (
    <Select
      sx={{ width: 'fit-content' }}
      defaultValue={type}
      onChange={(e) => setType(e.target.value)}
    >
      <MenuItem value='multiple choice'>Multiple Choice Question</MenuItem>
      <MenuItem value='content'>Content</MenuItem>
    </Select>
  )
}

export default SectionTypeDropdown;