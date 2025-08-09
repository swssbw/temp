'use client';

import { FormControl, FormControlLabel, Radio, RadioGroup, Stack, Typography } from '@mui/material';

import { useADASQuestion } from '@/hooks/useAnswerRequest';

import SectionTitle from '../SectionTitle';

export default function ADAS11() {
  const { currentQuestion, currentAnswer, handleAnswerChange } = useADASQuestion();

  if (!currentQuestion) return;

  return (
    <>
      <Stack
        p={5}
        gap={2}
      >
        <SectionTitle data={currentQuestion} />

        <FormControl>
          <RadioGroup
            aria-labelledby='demo-radio-buttons-group-label'
            defaultValue={0}
            name='radio-buttons-group'
            value={currentAnswer.answer[0]}
            onChange={(event: React.ChangeEvent<HTMLInputElement>) => handleAnswerChange(0, event.target.value)}
          >
            {currentQuestion.items[0].content.map((item, idx) => (
              <FormControlLabel
                key={idx}
                value={idx}
                control={<Radio />}
                label={
                  <Stack
                    direction='row'
                    gap={2}
                  >
                    <Typography fontWeight='bold'>{item.name}</Typography>
                    <Typography>{item.hint}</Typography>
                  </Stack>
                }
              />
            ))}
          </RadioGroup>
        </FormControl>
      </Stack>
    </>
  );
}
