'use client';

import { useParams } from 'next/navigation';

import { Divider, FormControlLabel, Grid, Radio, RadioGroup, Stack, Typography } from '@mui/material';

import { useADASStore } from '@/hooks/adasStore';
import { useADASQuestion } from '@/hooks/useAnswerRequest';

import { Description, Instruction } from '../Instruction';
import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';
import Unresolved from '../Unresolved';

export default function ADAS06() {
  // const params = useParams<{ index: string }>();
  // const currentIndex = parseInt(params.index);

  // const answer6 = useADASStore((state) => state.answer6);
  // const TEST = useADASStore((state) => state.data);
  // const data = TEST[currentIndex];

  const { currentQuestion, currentAnswer, handleAnswerChange, getFlatIndex } = useADASQuestion();

  // const handleAnswerChange = (idx: number, value: string) => {
  //   const current = answer6;
  //   const updated = [...current];

  //   // 빈 값이 들어가 sparse array 가 되는것 방지
  //   if (updated.length <= idx) {
  //     updated.length = idx + 1;
  //     updated.fill('', current.length, idx);
  //   }

  //   updated[idx] = value;

  //   useADASStore.setState({ answer6: [...updated] });
  // };

  if (!currentQuestion) return;

  return (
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
            <Grid size={4}>
              <Typography
                align='center'
                fontWeight='bold'
              >
                부분 과제
              </Typography>
            </Grid>
            <Grid size={4}>
              <Typography
                align='center'
                fontWeight='bold'
              >
                (필요시) 부분 과제 상기 시키기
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
              <Grid size={4}>
                <Typography fontWeight='bold'>{item.name}</Typography>
              </Grid>
              <Grid size={4}>
                <Stack>
                  <Typography variant='body2'>{item.hint}</Typography>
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
