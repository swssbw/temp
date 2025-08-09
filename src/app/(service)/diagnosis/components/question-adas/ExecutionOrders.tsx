'use client';

import { Stack, Typography, Grid, Divider, RadioGroup, FormControlLabel, Radio } from '@mui/material';

import { useADASQuestion } from '@/hooks/useAnswerRequest';

import { Description, Instruction } from '../Instruction';
import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';
import Unresolved from '../Unresolved';

export default function ExecutionOrders() {
  const { currentQuestion, currentAnswer, handleAnswerChange, getFlatIndex } = useADASQuestion();

  if (!currentQuestion) return;

  return (
    <Stack
      p={5}
      gap={3}
    >
      <SectionCard>
        <SectionTitle data={currentQuestion} />

        <Stack gap={10}>
          {currentQuestion.items.map((item, idx1) => (
            <div key={idx1}>
              <Stack
                key={idx1}
                gap={2}
              >
                {item.instructions.map((item) => (
                  <Instruction
                    item={item}
                    key={item.situation}
                  />
                ))}

                {item.description.map((item) => (
                  <Description
                    item={item}
                    key={item}
                  />
                ))}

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
                        명령 지침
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

                  {item.content.map((con, idx2) => {
                    const flatIndex = getFlatIndex(idx1, idx2);

                    return (
                      <Grid
                        container
                        spacing={2}
                        key={idx2}
                        alignItems='center'
                        sx={{ p: 1, borderBottom: '1px solid #ddd', pb: 1 }}
                      >
                        <Grid size={8}>
                          <Typography fontWeight='bold'>{con.name}</Typography>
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
              </Stack>
            </div>
          ))}
        </Stack>
      </SectionCard>
      <Divider variant='middle' />
      <Unresolved />
    </Stack>
  );
}
