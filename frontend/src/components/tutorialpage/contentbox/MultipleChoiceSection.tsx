import { useState } from "react";
import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  Radio,
  RadioGroup,
  Typography
} from "@mui/material";
import { Close } from "@mui/icons-material";


const MultipleChoiceSection = ({ role }: { role: string }) => {
  const [options, setOptions] = useState(['Option 1']);

  const handleAddOption = () => {
    // Find unique name for the new option.
    let counter = 1;
    while (true) {
      if (options.includes(`Option ${counter}`))
        counter++
      else
        break
    }
    setOptions([...options, `Option ${counter}`]);
  }

  const handleRemoveOption = (option: string) => {
    setOptions(options.filter(o => o !== option));
  }

  // Format is all characters are lowercase and spaces are replaced with dashes (-)
  const formatValue = (value: string) => (value.toLowerCase()).replace(/\s+/g, '-');

  return ((role === 'educator')
    ? <>
      <Typography>Question?</Typography>
      <FormGroup>
        <RadioGroup sx={{ width: '100%' }} id='radio-group'>
          {options.map(option => (
            <Box sx={{ display: 'flex', flexDirection: 'row' }}>
              <FormControlLabel value={formatValue(option)} control={<Radio />} label={option} />
              <Button onClick={() => handleRemoveOption(option)}>
                <Close />
              </Button>
            </Box>
          ))}
        </RadioGroup>
        <Button
          sx={{
            width: 'fit-content',
            color: 'gray'
          }}
          variant='text'
          onClick={handleAddOption}
        >
          + Add Option
        </Button>
      </FormGroup >
    </>
    : <>
        // components for student view
    </>
  )
}

export default MultipleChoiceSection;