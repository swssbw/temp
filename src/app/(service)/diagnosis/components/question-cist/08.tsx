'use client';

import { useState } from 'react';

import { Stack, Typography, Grid, TextField, Button } from '@mui/material';

import { data as cist1 } from '@/data/cist1';
import { useCISTQuestion } from '@/hooks/useAnswerRequest';

import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';
import Timer from '../Timer';

export default function CIST08() {
  const { currentIndex, currentQuestion, currentAnswer, handleAnswerChange } = useCISTQuestion();
  console.log(currentQuestion);

  const data = cist1[currentIndex];
  console.log(data);

  const [started, setStarted] = useState(false);

  if (!data) return;

  return (
    <Stack
      p={5}
      gap={3}
    >
      <SectionCard>
        <SectionTitle data={data} />

        <Stack>
          <Stack
            mb={1}
            direction='row'
            justifyContent='flex-end'
          >
            <Button
              variant='text'
              color='secondary'
              onClick={() => setStarted(true)}
            >
              타이머 시작
            </Button>
          </Stack>
          <Timer
            started={started}
            totalTime={60}
            onEnd={() => alert('시간 종료')}
          />
          <Stack>
            <Grid
              container
              spacing={2}
              sx={{ p: 1, borderBottom: '1px solid #ddd', backgroundColor: 'grey.200' }}
            >
              <Grid size={9}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  질문
                </Typography>
              </Grid>
              <Grid size={3}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  답변 기록
                </Typography>
              </Grid>
            </Grid>

            <Grid
              container
              spacing={2}
              alignItems='center'
              sx={{ borderBottom: '1px solid #ddd', p: 1 }}
            >
              <Grid size={9}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  {data.items[0].question}
                </Typography>
              </Grid>
              <Grid size={3}>
                <Stack alignItems='center'>
                  <TextField placeholder='정답 갯수를 입력해주세요.' />
                </Stack>
              </Grid>
            </Grid>
          </Stack>
        </Stack>
      </SectionCard>
    </Stack>
  );
}
