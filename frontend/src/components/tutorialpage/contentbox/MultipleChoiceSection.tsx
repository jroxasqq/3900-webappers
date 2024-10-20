import { KeyboardEvent, SetStateAction, useState } from "react";
import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  Input,
  Radio,
  RadioGroup,
  Typography
} from "@mui/material";
import { Close } from "@mui/icons-material";


const MultipleChoiceSection = ({ role }: { role: string }) => {
  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState(['Option 1']);
  const [answer, setAnswer] = useState('Option 1');
  const [newOption, setNewOption] = useState('');

  const handleQuestionChange = (e: { target: { value: string } }) => {
    setQuestion(e.target.value);
  }

  const handleAddOption = (e: KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    // Only add option if 'enter' key is pressed
    if (e.key === 'Enter')
      setOptions([...options, newOption]);
  }

  const handleRemoveOption = (option: string) => {
    setOptions(options.filter(o => o !== option));
  }

  const handleSave = () => {
    const data = { question, options, answer };
    console.log(data);
  };

  // Format is all characters of an option simply to lowercase.
  const formatValue = (value: string) => (value.toLowerCase());

  return ((role === 'educator')
    ? <>
      <Input
        sx={{
          width: '100%',
          fontSize: '1em',
          ':before': { borderBottomColor: 'white' },
          ':after': { borderBottomColor: 'white' }
        }}
        id='multiple-choice-question'
        placeholder='Type the question here'
        onChange={handleQuestionChange}
      />
      <Box sx={{ marginTop: '1em' }}>
        <Typography>(Select the correct answer below)</Typography>
        <FormGroup>
          <RadioGroup
            onChange={(e) => setAnswer(e.target.value)}
            value={formatValue(answer)}
          >
            {options.map(option => (
              <Box sx={{ display: 'flex', flexDirection: 'row' }}>
                <FormControlLabel value={formatValue(option)} control={<Radio />} label={option} />
                <Button onClick={() => handleRemoveOption(option)}>
                  <Close />
                </Button>
              </Box>
            ))}
          </RadioGroup>
        </FormGroup >
      </Box >
      <Box sx={{ display: 'flex', flexDirection: 'row' }}>
        <Input
          sx={{
            width: '100%',
            ':before': { borderBottomColor: 'white' },
            ':after': { borderBottomColor: 'white' }
          }}
          placeholder="Type a new option here, then press 'enter'"
          onChange={(e) => setNewOption(e.target.value)}
          onKeyDown={(e) => handleAddOption(e)}
        />
      </Box>
      <Button
        sx={{
          width: 'fit-content',
          marginTop: '2em'
        }}
        variant='contained'
        onClick={handleSave}
      >
        Save
      </Button>
    </>
    : <>
        // components for student view
    </>
  )
}

export default MultipleChoiceSection;