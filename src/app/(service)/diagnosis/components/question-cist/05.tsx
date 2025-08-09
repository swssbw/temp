'use client';

import Image from 'next/image';
import React from 'react';

import { Stack, Typography, Grid, FormControlLabel, Radio, RadioGroup } from '@mui/material';

import { data as cist1 } from '@/data/cist1';
import { useCISTQuestion } from '@/hooks/useAnswerRequest';

import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';
export default function CIST05() {
  const { currentIndex, currentQuestion, currentAnswer, handleAnswerChange } = useCISTQuestion();
  console.log(currentQuestion);

  const data = cist1[currentIndex];
  console.log(data);
  if (!data) return;

  return (
    <Stack
      p={5}
      gap={3}
    >
      <SectionCard>
        <SectionTitle data={data} />

        <Stack>
          <Grid
            container
            spacing={2}
            sx={{ p: 1, borderBottom: '1px solid #ddd', backgroundColor: 'grey.200' }}
          >
            <Grid size={8}>
              <Typography
                align='center'
                fontWeight='bold'
              >
                질문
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

          {data.items.map((item, idx) => (
            <React.Fragment key={idx}>
              <Grid
                container
                gap={1}
                sx={{ p: 1, borderBottom: '1px solid #ddd', backgroundColor: 'grey.100' }}
              >
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  {item.question}
                </Typography>
                <Typography>{item.desc}</Typography>
              </Grid>

              <Grid
                container
                spacing={2}
                alignItems='center'
                sx={{ borderBottom: '1px solid #ddd' }}
              >
                <Grid
                  size={8}
                  sx={{ position: 'relative', height: '150px' }}
                >
                  {item.src && item.src.length > 0 && (
                    <Image
                      src={item.src[0]}
                      alt={item.src[0]}
                      fill
                      objectFit='contain'
                    />
                  )}
                </Grid>
                <Grid size={4}>
                  <RadioGroup
                    row
                    // value={currentAnswer.answer[idx]}
                    // onChange={(e) => handleAnswerChange(idx, e.target.value)}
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
            </React.Fragment>
          ))}
        </Stack>
      </SectionCard>
    </Stack>
  );
}
