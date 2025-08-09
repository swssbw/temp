'use client';

import { useState } from 'react';
import { SwiperSlide } from 'swiper/react';

import { Stack, Typography, Checkbox, FormControlLabel, TextField, Grid, Divider } from '@mui/material';

import { useADASQuestion } from '@/hooks/useAnswerRequest';

import { ContentButton } from '../ContentButton';
import FullScreenModal from '../FullScreenModal';
import { Description, Instruction } from '../Instruction';
import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';
import CardSwiperContainer from '../SwiperContainer';
import Unresolved from '../Unresolved';

export default function WordReminder() {
  const { currentIndex, currentQuestion, currentAnswer, handleAnswerChange } = useADASQuestion();
  console.log('currentQuestion', currentQuestion);
  console.log('currentAnswer', currentAnswer);

  const [contentModalOpen, setContentModalOpen] = useState(false);
  const [noWordChecked, setNoWordChecked] = useState(false);

  // 단어가 하나라도 체크되어 있는지 확인
  const hasCheckedWords = currentAnswer.answer.length > 0;

  return (
    <>
      <Stack
        p={5}
        gap={3}
      >
        <SectionCard>
          <SectionTitle data={currentQuestion} />
          {currentIndex !== 5 && <Description item='단어 회상은 총 3회차 진행됩니다.' />}
          {currentQuestion.items[0].instructions.map((item) => (
            <Instruction
              item={item}
              key={item.situation}
            />
          ))}

          {currentIndex !== 5 && (
            <ContentButton
              title='단어 카드 열기'
              handleClickOpen={() => setContentModalOpen(true)}
            />
          )}
        </SectionCard>

        <SectionCard>
          <Typography
            variant='h6'
            gutterBottom
          >
            답안 입력
          </Typography>

          <Grid container>
            {currentQuestion.items[0].content.map((word, index) => (
              <Grid
                size={6}
                key={index}
              >
                <FormControlLabel
                  control={
                    <Checkbox
                      disabled={noWordChecked}
                      name={word.name}
                      checked={currentAnswer.answer[index] === 0}
                      onChange={(e) => handleAnswerChange(index, e.target.checked ? '0' : '1')}
                    />
                  }
                  label={
                    <Typography
                      component='span'
                      color={noWordChecked ? 'text.disabled' : 'text.primary'}
                    >
                      {word.name}
                    </Typography>
                  }
                />
              </Grid>
            ))}
          </Grid>

          <Stack mt={2}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={noWordChecked}
                  disabled={hasCheckedWords}
                  onChange={(_, checked) => setNoWordChecked(checked)}
                />
              }
              label={
                <Typography
                  component='span'
                  color={hasCheckedWords ? 'text.disabled' : 'text.primary'}
                >
                  회상한 단어 없음
                </Typography>
              }
            />

            <TextField
              placeholder='대상자 답변이나 목록에 없는 단어를 기록할 수 있습니다.'
              multiline
              rows={3}
              fullWidth
              disabled={hasCheckedWords}
            />
          </Stack>
        </SectionCard>

        <Divider variant='middle' />

        <Unresolved />
      </Stack>

      <FullScreenModal
        handleClose={() => setContentModalOpen(false)}
        open={contentModalOpen}
      >
        <CardSwiperContainer>
          {currentQuestion.items[0].content.map((item, index: number) => (
            <SwiperSlide key={index}>
              <Typography
                variant='h1'
                sx={{ fontSize: '3rem', fontWeight: 'bold' }}
              >
                {item.name}
              </Typography>
            </SwiperSlide>
          ))}
        </CardSwiperContainer>
      </FullScreenModal>
    </>
  );
}
