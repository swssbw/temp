'use client';
import { useRouter, useParams, usePathname } from 'next/navigation';
import { PropsWithChildren, useEffect, useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';

import { Button, Dialog, Divider, Grid, MenuItem, NativeSelect, Select, Stack, Typography } from '@mui/material';

import SectionCard from '@/app/(service)/diagnosis/components/SectionCard';
import { useGlobalStore } from '@/hooks/globalStore';

import ComparisonCharts, { ComparisonLabel, Row } from './components/barchart';

const METRICS = ['지남력', '주의력', '시공간기능', '집행기능', '기억력', '언어기능'];

// 임시: API 대신 랜덤 생성
const rand = () => Math.floor(Math.random() * 101);
const makeData = (label: ComparisonLabel): Row[] => [
  { category: label, ...Object.fromEntries(METRICS.map((m) => [m, rand()])) },
  { category: '홍길동', ...Object.fromEntries(METRICS.map((m) => [m, rand()])) },
];

// 보고서는 adas/cist 따로
export default function Report() {
  const [dialogOpen, setDialogOpen] = useState(false); // 검사종료 다이얼로그
  const router = useRouter();
  const patient = useGlobalStore((s) => s.patient);

  const [compareWith, setCompareWith] = useState<ComparisonLabel>('유사나이대 평균');
  const [data, setData] = useState<Row[]>(() => makeData(compareWith));

  const onChangeCompare = (v: ComparisonLabel) => {
    setCompareWith(v);
    // TODO: API 호출 후 setData(response)
    setData(makeData(v)); // 임시 랜덤
  };

  return (
    <Stack>
      <Stack
        direction='row'
        justifyContent='space-between'
        gap={1}
      >
        <Button
          size='small'
          variant='text'
          onClick={() => setDialogOpen(true)}
        >
          다른 회차 보기
        </Button>

        <Stack
          direction='row'
          gap={1}
        >
          {/* <Button
            size='small'
            variant='text'
          >
            보고서 공유하기
          </Button> */}
          <Button
            onClick={() => router.push('/rehab/0')}
            size='small'
            variant='text'
          >
            재활콘텐츠 시작하기
          </Button>
        </Stack>
      </Stack>

      <Stack gap={3}>
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
          mt={3}
        >
          <Typography variant='h5'>인지 기능 평가 분석 보고서</Typography>

          <Stack>
            <Typography>{patient?.name || ''}님</Typography>
          </Stack>
        </Stack>

        <Divider />
        <Stack
          sx={{ padding: '0 20px' }}
          gap={5}
        >
          <Stack gap={2}>
            <Typography variant='h6'>결과 요약</Typography>

            <Stack
              direction='row'
              gap={2}
            >
              <InfoCard>
                <Typography>점수</Typography>
                <Typography fontSize={40}>67</Typography>
              </InfoCard>

              <InfoCard>
                <Typography>인지 위험도</Typography>
                <Typography fontSize={40}>보통</Typography>
              </InfoCard>
            </Stack>
            <Stack
              direction='row'
              gap={2}
            >
              <InfoCard>
                <Typography>강점</Typography>
                <Typography fontSize={40}>단어재인</Typography>
              </InfoCard>

              <InfoCard>
                <Typography>약점</Typography>
                <Typography fontSize={40}>관념행동</Typography>
              </InfoCard>
            </Stack>
          </Stack>

          <Stack gap={2}>
            <Stack
              direction='row'
              justifyContent='space-between'
            >
              <Typography variant='h6'>세부 결과</Typography>

              <NativeSelect
                defaultValue={1}
                inputProps={{
                  name: 'age',
                  id: 'uncontrolled-native',
                }}
                onChange={(e) => onChangeCompare(e.target.value as ComparisonLabel)}
              >
                <option value='유사나이대 평균'>유사 나이와 비교</option>
                <option value='직전회차'>직전회차와 비교</option>
              </NativeSelect>
            </Stack>
            <ComparisonCharts
              data={data}
              compareWith={compareWith}
              onChangeCompare={onChangeCompare}
              metrics={METRICS}
              domain={[0, 100]}
            />
            {/* <div style={{ width: '100%', height: 500 }}>
              <ResponsiveContainer
                width='100%'
                height='100%'
              >
                <BarChart
                  data={data}
                  layout='vertical'
                  margin={{ top: 20, right: 30, left: 50, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray='3 3' />
                  <XAxis
                    type='number'
                    domain={[0, 100]}
                  />
                  <YAxis
                    type='category'
                    dataKey='name'
                  />
                  <Tooltip />
                  <Legend />
                  <Bar
                    dataKey='average'
                    name='유사나이대 평균'
                    fill='#8884d8'
                  />
                  <Bar
                    dataKey='person'
                    name='홍길동 씨'
                    fill='#82ca9d'
                  />
                </BarChart>
              </ResponsiveContainer>
            </div> */}
          </Stack>

          <Stack gap={2}>
            <Typography variant='h6'>위험 증상</Typography>
            <InfoCard>
              일부 인지 기능 영역에서 또래 평균 대비 현저히 낮은 점수를 보였습니다. 특히 주의력과 기억력 항목에서 20점
              이상 차이가 확인되어, 일상 생활 중 집중력 저하나 단기 기억 손실과 같은 증상이 나타날 가능성이 있습니다.
              또한 시공간기능과 집행기능에서도 경미한 저하가 관찰되어, 복잡한 작업 계획이나 공간 지각이 필요한 상황에서
              어려움을 겪을 수 있습니다. 이러한 결과는 초기 인지 저하나 경도인지장애(MCI)의 징후일 수 있습니다.
            </InfoCard>
          </Stack>
        </Stack>
      </Stack>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
      >
        <Stack
          p={5}
          gap={5}
          alignItems='center'
        >
          <Stack gap={2}>
            <Typography variant='h6'>{patient?.name || ''}님의 지난 인지 기능 평가 내역</Typography>
            <Stack
              p={2}
              sx={{ background: '#eee', borderRadius: '8px' }}
            >
              <Typography
                sx={{ cursor: 'pointer' }}
                onClick={() => setDialogOpen(false)}
              >
                1회차 (2025.07.29)
              </Typography>
            </Stack>
          </Stack>
          <Stack
            sx={{ width: '100%' }}
            direction='row'
            justifyContent='flex-end'
            gap={1}
          >
            <Button
              onClick={() => setDialogOpen(false)}
              variant='outlined'
              color='secondary'
            >
              닫기
            </Button>
          </Stack>
        </Stack>
      </Dialog>
    </Stack>
  );
}

function InfoCard({ children }: PropsWithChildren) {
  return (
    <Stack
      flex={1}
      alignItems='center'
      gap={1}
      p={2}
      sx={{
        border: '1px solid #e5e7eb',
        borderRadius: '16px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
        backgroundColor: '#ffffff',
      }}
    >
      {children}
    </Stack>
  );
}
