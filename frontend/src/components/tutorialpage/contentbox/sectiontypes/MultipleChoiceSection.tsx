import { KeyboardEvent, SetStateAction, useEffect, useState } from "react";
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
import { SectionMultipleChoice } from "@/types";

/**
 * An input form for creating and editing multiple choice sections
 */
const MultipleChoiceSection = ({
  sectionContent,
  setSectionContent
}: {
  sectionContent: { question: string, options: string[], correct_answer: string },
  setSectionContent: (_: SectionMultipleChoice) => void;
}) => {
  const [question, setQuestion] = useState(sectionContent.question);
  const [options, setOptions] = useState(sectionContent.options);
  const [correct_answer, setAnswer] = useState(sectionContent.correct_answer);
  const [newOption, setNewOption] = useState('');

  useEffect(() => {
    setQuestion(sectionContent.question);
    setOptions(sectionContent.options);
    setAnswer(sectionContent.correct_answer);
  }, [sectionContent.question, sectionContent.options, sectionContent.correct_answer]);

  useEffect(() => {
    setSectionContent({ question, options, correct_answer });
  }, [question, options, correct_answer]);

  const handleQuestionChange = (e: { target: { value: string } }) =>
    setQuestion(e.target.value);

  const handleAddOption = (e: KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
    // Only add option if 'enter' key is pressed
    if (e.key === 'Enter') {
      // Prevent duplicates
      if (options.includes(newOption)) return;

      setOptions([...options, newOption]);
      (document.getElementById('new-option-input') as HTMLInputElement).value = '';
    }
  }

  const handleRemoveOption = (option: string) => {
    setOptions(options.filter(o => o !== option));
  }

  const handleSelectAnswer = (e: { target: { value: SetStateAction<string>; }; }) => {
    setAnswer(e.target.value);
  }

  // Format is all characters of an option simply to lowercase.
  // const formatValue = (value: string) => (value ? value.toLowerCase() : '');

  return (
    <>
      <Input
        sx={{
          width: '100%',
          fontSize: '1em',
          ':before': { borderBottomColor: 'white' },
          ':after': { borderBottomColor: 'white' }
        }}
        placeholder='Type the question here'
        value={question}
        onChange={handleQuestionChange}
      />
      <Box sx={{ marginTop: '1em' }}>
        <Typography>(Select the correct answer below)</Typography>
        <FormGroup>
          <RadioGroup
            onChange={handleSelectAnswer}
            value={correct_answer}
          >
            {options && options.map(option => (
              <Box sx={{ display: 'flex', flexDirection: 'row' }} key={option}>
                <FormControlLabel value={option} control={<Radio />} label={option} />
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
          id='new-option-input'
          placeholder="Type a new option here, then press 'enter'"
          onChange={(e) => setNewOption(e.target.value)}
          onKeyDown={(e) => handleAddOption(e)}
        />
      </Box>
    </>
  )
}

export default MultipleChoiceSection;