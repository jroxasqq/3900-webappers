import { MenuItem, Select } from "@mui/material";

/**
 * An input dropdown for selecting section type
 */
const SectionTypeDropdown = ({
  sectionType,
  setSectionType
}: {
  sectionType: string,
  setSectionType: (_: string) => void
}) => {
  return (
    <Select
      sx={{ width: 'fit-content' }}
      value={sectionType}
      onChange={(e) => setSectionType(e.target.value)}
    >
      <MenuItem value='multiple choice'>Multiple Choice Question</MenuItem>
      <MenuItem value='content'>Content</MenuItem>
      <MenuItem value='hotspot'>Hotspot</MenuItem>
    </Select>
  )
}

export default SectionTypeDropdown;