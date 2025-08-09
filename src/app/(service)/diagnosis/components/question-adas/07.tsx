'use client';

import { useParams } from 'next/navigation';
import { useState } from 'react';

import { Divider, FormControlLabel, Grid, Radio, RadioGroup, Stack, TextField, Typography } from '@mui/material';

import { useADASStore } from '@/hooks/adasStore';
import { useADASQuestion } from '@/hooks/useAnswerRequest';

import { Description } from '../Instruction';
import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';
import Unresolved from '../Unresolved';

export default function ADAS07() {
  // const params = useParams<{ index: string }>();
  // const currentIndex = parseInt(params.index);

  // const answer7 = useADASStore((state) => state.answer7);
  // const TEST = useADASStore((state) => state.data);
  // const data = TEST[currentIndex];

  // const handleAnswerChange = (index: number, value: string) => {
  //   const updated = [...answer7];

  //   const prev = updated[index] || ',';
  //   const [, prevResult = ''] = prev.split(',');

  //   updated[index] = `${value},${prevResult}`;

  //   useADASStore.setState({ answer7: updated });
  // };

  const { currentQuestion, currentAnswer, handleAnswerChange, getFlatIndex } = useADASQuestion();
  const [wordList, setWordList] = useState<string[]>([]);

  if (!currentQuestion) return;

  return (
    <Stack
      p={5}
      gap={3}
    >
      <SectionCard>
        <SectionTitle data={currentQuestion} />
        <Description item={currentQuestion.items[0].description.join(`\\n`)} />
      </SectionCard>

      <SectionCard>
        <Typography
          variant='h6'
          gutterBottom
        >
          답안 입력
        </Typography>

        <Stack>
          <Grid
            container
            spacing={2}
            sx={{ p: 1, borderBottom: '1px solid #ddd', backgroundColor: 'grey.200' }}
          >
            <Grid size={2}>
              <Typography
                align='center'
                fontWeight='bold'
              >
                항목
              </Typography>
            </Grid>
            <Grid size={6}>
              <Typography
                align='center'
                fontWeight='bold'
              >
                질문 및 답변
              </Typography>
            </Grid>
            <Grid size={2}>
              <Typography
                align='center'
                fontWeight='bold'
              >
                정답
              </Typography>
            </Grid>
            <Grid size={2}>
              <Typography
                align='center'
                fontWeight='bold'
              >
                오답
              </Typography>
            </Grid>
          </Grid>

          {/* 데이터 행 */}
          {currentQuestion.items[0].content.map((item, idx) => (
            <Grid
              container
              spacing={2}
              key={idx}
              alignItems='center'
              sx={{ p: 1, borderBottom: '1px solid #ddd', pb: 1 }}
            >
              <Grid size={2}>
                <Typography fontWeight='bold'>{item.name}</Typography>
              </Grid>
              <Grid size={6}>
                <Stack>
                  <Typography variant='body2'>{item.hint}</Typography>
                  <TextField
                    size='small'
                    fullWidth
                    value={wordList[idx]}
                    onChange={(e) => {
                      const prev = [...wordList];
                      prev[idx] = e.target.value;
                      setWordList(prev);
                    }}
                  />
                </Stack>
              </Grid>
              <Grid size={4}>
                <RadioGroup
                  row
                  value={currentAnswer.answer[idx]}
                  onChange={(e) => handleAnswerChange(idx, e.target.value)}
                  sx={{ gap: '16px' }}
                >
                  <Grid size={6}>
                    <FormControlLabel
                      value='0'
                      control={<Radio />}
                      label=''
                      sx={{
                        justifyContent: 'center',
                        width: '100%',
                        margin: 0,
                      }}
                    />
                  </Grid>
                  <Grid size={6}>
                    <FormControlLabel
                      value='1'
                      control={<Radio />}
                      label=''
                      sx={{ justifyContent: 'center', width: '100%', margin: 0 }}
                    />
                  </Grid>
                </RadioGroup>
              </Grid>
            </Grid>
          ))}
        </Stack>
      </SectionCard>

      <Divider variant='middle' />

      <Unresolved />
    </Stack>
  );
}
