'use client';

import { useParams } from 'next/navigation';
import { useState } from 'react';

import { Checkbox, Divider, FormControlLabel, Grid, Stack, Typography } from '@mui/material';

import { useADASStore } from '@/hooks/adasStore';
import { useADASQuestion } from '@/hooks/useAnswerRequest';

import EmblaCarousel from '../carousel';
import { ContentButton } from '../ContentButton';
import FullScreenModal from '../FullScreenModal';
import { Description, Instruction } from '../Instruction';
import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';

export default function ADAS08() {
  const { currentIndex, currentQuestion, currentAnswer, handleAnswerChange } = useADASQuestion();

  const [contentModalOpen, setContentModalOpen] = useState('');
  const [targetWords, setTargetWords] = useState<string[]>([]);

  const answerWordsList = currentQuestion?.items[0].content.filter((item) => item.isAnswer);
  const testWordsList = currentQuestion?.items[0].content;

  const [ynList, setYNList] = useState<string[]>(Array(answerWordsList.length).fill(''));
  const [retryList, setRetryList] = useState<string[]>(Array(testWordsList.length).fill(''));

  const handleClickOpen = (type: string) => {
    if (type === 'answer') {
      setTargetWords(answerWordsList.map((item) => item.name));
    }

    if (type === 'test') {
      setTargetWords(testWordsList.map((item) => item.name));
    }

    setContentModalOpen(type);
  };

  const handleClose = () => {
    console.log(ynList);
    console.log(retryList);

    // NOTE: 재지시 여부가 "1"인 경우 횟수에 +1
    const retryCount = retryList.reduce((acc, curr) => acc + (curr === '1' ? 1 : 0), 0);
    // const cog10Answer = ynList.map(item => item )
    // handleAnswerChange();
    // setContentModalOpen('');
  };

  const handleRetryClick = (index: number) => {
    const newList = [...retryList];
    newList[index] = 'retry';
    setRetryList(newList);
  };

  const handleYNClick = (index: number, value: string) => {
    const newList = [...ynList];
    newList[index] = value;
    setYNList(newList);
  };

  const testReplyOptions: { value: 'y' | 'n'; label: string }[] = [
    { value: 'y', label: '예' },
    { value: 'n', label: '아니오' },
  ];

  if (!currentQuestion) return;

  return (
    <>
      <Stack
        p={5}
        gap={3}
      >
        <SectionCard>
          <SectionTitle data={currentQuestion} />

          <Description item={currentQuestion.items[0].description.join(`\\n`)} />

          {currentQuestion.items[0].instructions.map((item) => (
            <Instruction
              item={item}
              key={item.situation}
            />
          ))}

          <Stack
            direction='row'
            gap={3}
          >
            <ContentButton
              title='단어 카드 열기'
              handleClickOpen={() => handleClickOpen('answer')}
            />
            <ContentButton
              color='success'
              title='재인 검사 하기'
              handleClickOpen={() => handleClickOpen('test')}
            />
          </Stack>
        </SectionCard>

        <Divider variant='middle' />

        {/* <SectionCard>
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
              <Grid size={6}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  단어
                </Typography>
              </Grid>
              <Grid size={2}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  예
                </Typography>
              </Grid>
              <Grid size={2}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  아니오
                </Typography>
              </Grid>
              <Grid size={2}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  재지시
                </Typography>
              </Grid>
            </Grid>

            {data.items[0].content.map((item, idx) => (
              <Grid
                container
                key={idx}
                alignItems='center'
                sx={{ borderBottom: '1px solid #ddd' }}
              >
                <Grid size={6}>
                  <Typography
                    fontWeight={item.isAnswer ? '700' : '400'}
                    align='center'
                  >
                    {item.name}
                  </Typography>
                </Grid>
                <Grid size={2}>
                  <Stack alignItems='center'>
                    <Checkbox
                      disabled
                      checked={answer8[idx]?.split(',')[0] === 'y'}
                    />
                  </Stack>
                </Grid>
                <Grid size={2}>
                  <Stack alignItems='center'>
                    <Checkbox
                      disabled
                      checked={answer8[idx]?.split(',')[0] === 'n'}
                    />
                  </Stack>
                </Grid>
                <Grid size={2}>
                  <Stack alignItems='center'>
                    <Checkbox
                      disabled
                      checked={answer8[idx]?.split(',')[1] === 'retry'}
                    />
                  </Stack>
                </Grid>
              </Grid>
            ))}
          </Stack>
        </SectionCard> */}
      </Stack>

      <FullScreenModal
        handleClose={() => {
          handleClose();
        }}
        open={!!contentModalOpen}
      >
        <EmblaCarousel
          slides={targetWords.map((word, index: number) => (
            <Stack
              key={index}
              alignItems='center'
              sx={{
                p: 5,
                borderRadius: '24px',
                gap: 5,
                background: '#fff',
                border: '1px solid #ddd',
                height: '500px',
                width: '400px',
              }}
            >
              <Stack
                height='100%'
                justifyContent='center'
              >
                <Typography
                  variant='h1'
                  sx={{ fontSize: '3rem', fontWeight: 'bold' }}
                >
                  {word}
                </Typography>
              </Stack>

              {contentModalOpen === 'test' && (
                <Stack
                  alignItems='center'
                  gap={2}
                >
                  {index > 1 && (
                    <FormControlLabel
                      control={
                        <Checkbox
                          color='success'
                          checked={retryList[index] === 'retry'}
                          onChange={() => handleRetryClick(index)}
                        />
                      }
                      label='재지시'
                    />
                  )}
                  <Stack
                    direction='row'
                    gap={2}
                  >
                    {testReplyOptions.map((option) => (
                      <Stack
                        key={option.value}
                        onClick={() => handleYNClick(index, option.value)}
                        sx={{
                          width: '150px',
                          height: '75px',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          borderRadius: '16px',
                          border:
                            ynList[index]?.split(',')[0] === option.value ? '1px solid #68AD7E' : '1px solid #ddd',
                          color: ynList[index]?.split(',')[0] === option.value ? '#fff' : '#333',
                          backgroundColor: ynList[index]?.split(',')[0] === option.value ? '#68AD7E' : '#fff',
                          boxShadow: ynList[index]?.split(',')[0] === option.value ? '0 0 8px #68AD7E' : 'none',
                        }}
                      >
                        {option.label}
                      </Stack>
                    ))}
                  </Stack>
                </Stack>
              )}
            </Stack>
          ))}
        />
      </FullScreenModal>
    </>
  );
}
