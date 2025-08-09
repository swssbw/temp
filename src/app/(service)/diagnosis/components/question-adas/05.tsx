//TODO: 렌더링 성능 개선 필요
'use client';

import Image from 'next/image';
import { useState, memo } from 'react';

import {
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
  Switch,
  FormControlLabel,
  RadioGroup,
  Radio,
} from '@mui/material';

import { useADASQuestion } from '@/hooks/useAnswerRequest';

import EmblaCarousel from '../carousel';
import { ContentButton } from '../ContentButton';
import FullScreenModal from '../FullScreenModal';
import { Description, Instruction } from '../Instruction';
import SectionCard from '../SectionCard';
import SectionTitle, { SectionSubTitle } from '../SectionTitle';
import Unresolved from '../Unresolved';

export default function ADAS05() {
  const { currentQuestion, currentAnswer, handleAnswerChange, getFlatIndex } = useADASQuestion();

  const [wordList, setWordList] = useState<string[]>(Array(currentQuestion.items[0].content.length).fill(''));

  const [contentModalOpen, setContentModalOpen] = useState(false);

  const handleClickOpen = () => {
    setContentModalOpen(true);
  };

  const handleClose = () => {
    setContentModalOpen(false);
  };

  const [hintMap, setHintMap] = useState<Record<number, boolean>>({});

  const toggleHint = (index: number) => {
    setHintMap((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  if (!currentQuestion) return;

  return (
    <>
      <Stack
        p={5}
        gap={3}
      >
        <SectionCard>
          <SectionTitle data={currentQuestion} />
          <SectionSubTitle title={`${currentQuestion.items[0].name}`} />

          {currentQuestion.items[0].description.map((item) => (
            <Description
              item={item}
              key={item}
            />
          ))}

          {currentQuestion.items[0].instructions.map((item) => (
            <Instruction
              item={item}
              key={item.situation}
            />
          ))}

          <ContentButton
            title='물건 카드 열기'
            handleClickOpen={handleClickOpen}
          />
        </SectionCard>

        {/* 5-1 채점 */}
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
              <Grid size={3}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  사물
                </Typography>
              </Grid>
              <Grid size={5}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  답변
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
                <Grid size={3}>
                  <Typography fontWeight='bold'>{item.name}</Typography>
                </Grid>
                <Grid size={5}>
                  <TextField
                    size='small'
                    fullWidth
                    disabled
                    value={wordList[idx]}
                  />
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

        <SectionCard>
          <SectionSubTitle title={`${currentQuestion.items[1].name}`} />

          {currentQuestion.items[1].description.map((item) => (
            <Description
              item={item}
              key={item}
            />
          ))}
          {currentQuestion.items[1].instructions.map((item) => (
            <Instruction
              item={item}
              key={item.situation}
            />
          ))}
        </SectionCard>

        {/* 5-2 채점 */}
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
              <Grid size={3}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  손가락
                </Typography>
              </Grid>
              <Grid size={5}>
                <Typography
                  align='center'
                  fontWeight='bold'
                >
                  답변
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
            {currentQuestion.items[1].content.map((item, idx) => {
              const flatIndex = getFlatIndex(1, idx);

              return (
                <Grid
                  container
                  spacing={2}
                  key={idx}
                  alignItems='center'
                  sx={{ p: 1, borderBottom: '1px solid #ddd', pb: 1 }}
                >
                  <Grid size={3}>
                    <Typography fontWeight='bold'>{item.name}</Typography>
                  </Grid>
                  <Grid size={5}>
                    <TextField
                      size='small'
                      fullWidth
                      value={wordList[flatIndex]}
                      onChange={(e) => {
                        const prev = [...wordList];
                        prev[flatIndex] = e.target.value;
                        setWordList(prev);
                      }}
                    />
                  </Grid>
                  <Grid size={4}>
                    <RadioGroup
                      row
                      value={String(currentAnswer.answer[flatIndex])}
                      onChange={(e) => handleAnswerChange(flatIndex, e.target.value)}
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
              );
            })}
          </Stack>
        </SectionCard>
        <Divider variant='middle' />

        <Unresolved />
      </Stack>

      <FullScreenModal
        handleClose={() => {
          handleClose();
        }}
        open={contentModalOpen}
      >
        <EmblaCarousel
          slides={currentQuestion.items[0].content.map((item, index: number) => (
            <Stack
              key={index}
              alignItems='center'
              sx={{
                p: 5,
                borderRadius: 5,
                background: '#fff',
                border: '1px solid #ddd',
                width: '400px',
              }}
            >
              <FormControlLabel
                control={
                  <Switch
                    checked={!!hintMap[index]}
                    onChange={() => toggleHint(index)}
                  />
                }
                label='힌트 보기'
              />
              <Image
                src={item.src as string}
                alt={item.hint as string}
                width={250}
                height={250}
              />
              <Typography sx={{ height: '30px', color: 'text.secondary' }}>{!!hintMap[index] && item.hint}</Typography>
              <TextField
                placeholder='답변 입력'
                value={wordList[index]}
                onChange={(e) => {
                  const prev = [...wordList];
                  prev[index] = e.target.value;
                  setWordList(prev);
                }}
              />
            </Stack>
          ))}
        />
      </FullScreenModal>
    </>
  );
}
