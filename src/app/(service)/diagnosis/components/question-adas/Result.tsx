'use client';

import { useState } from 'react';

import { Button, Grid, Skeleton, Stack, Typography } from '@mui/material';

import { useADASStore } from '@/hooks/adasStore';
import { useGlobalStore } from '@/hooks/globalStore';
import fetcher from '@/lib/fetcher';

import SectionCard from '../SectionCard';

export default function Result() {
  const { id } = useGlobalStore((s) => s.patient);
  const data = useADASStore((s) => s.data);
  console.log(data);

  const [result, setResult] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const getAdasResult = async () => {
    const { roundId } = useADASStore.getState();

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
    }, 800);

    // const { data } = await fetcher.get('/adas/result', {
    //   params: {
    //     patient_id: id,
    //     round_id: roundId,
    //   },
    // });
    // console.log(data);
    // useADASStore.setState({ data: adas });

    const tmpResult = data.map(() => Math.floor(Math.random() * 11));
    setResult(tmpResult);
  };

  return (
    <>
      <Stack
        p={5}
        gap={3}
      >
        <SectionCard>
          <Stack
            direction='row'
            justifyContent='space-between'
          >
            <Typography variant='h5'>ADAS-cog13 검사 결과</Typography>
            <Button
              onClick={getAdasResult}
              color='secondary'
            >
              채점하기
            </Button>
          </Stack>

          <Stack sx={{ position: 'relative' }}>
            {isLoading ? (
              <Skeleton
                variant='rounded'
                width='100%'
                height={700}
              />
            ) : (
              <>
                <Grid
                  container
                  spacing={2}
                  sx={{ p: 1, borderBottom: '1px solid #ddd', backgroundColor: 'grey.200' }}
                >
                  <Grid size={1} />
                  <Grid size={8}>
                    <Typography
                      align='center'
                      fontWeight='bold'
                    >
                      검사 항목
                    </Typography>
                  </Grid>
                  <Grid size={3}>
                    <Typography
                      align='center'
                      fontWeight='bold'
                    >
                      점수
                    </Typography>
                  </Grid>
                </Grid>
                {data.map((item, idx) => (
                  <Grid
                    container
                    spacing={2}
                    key={idx}
                    alignItems='center'
                    sx={{ p: 1, borderBottom: '1px solid #ddd', pb: 1 }}
                  >
                    <Grid size={1}>
                      <Typography
                        variant='body2'
                        color='textSecondary'
                      >
                        {item.cognitive_id}
                      </Typography>
                    </Grid>
                    <Grid size={8}>
                      <Typography fontWeight='bold'>{item.cognitive_name}</Typography>
                    </Grid>
                    <Grid size={3}>
                      <Typography textAlign='center'>{result[idx]}</Typography>
                    </Grid>
                  </Grid>
                ))}

                <Grid
                  container
                  spacing={2}
                  sx={{ p: 1, borderBottom: '1px solid #ddd', backgroundColor: 'grey.100' }}
                >
                  <Grid size={1} />
                  <Grid size={8}>
                    <Typography
                      align='right'
                      fontWeight='bold'
                    >
                      총점
                    </Typography>
                  </Grid>
                  <Grid size={3}>
                    <Typography
                      align='center'
                      fontWeight='bold'
                    >
                      {result.reduce((sum, val) => sum + val, 0)}
                    </Typography>
                  </Grid>
                </Grid>
              </>
            )}
          </Stack>
        </SectionCard>
      </Stack>
    </>
  );
}
