'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Box, Button, Stack, Dialog, Typography } from '@mui/material';

import { useADASStore } from '@/hooks/adasStore';
import { useGlobalStore } from '@/hooks/globalStore';
import { useADASQuestion } from '@/hooks/useAnswerRequest';
import fetcher from '@/lib/fetcher';

import SettingMenu from './GNBSettingMenu';

export default function GNB() {
  const { id } = useGlobalStore((s) => s.patient);
  const { testType, currentIndex } = useADASQuestion();

  const router = useRouter();

  const [dialogOpen, setDialogOpen] = useState(false); // 검사종료 다이얼로그

  const handleClickPrev = () => {
    if (testType === 'cist' && currentIndex === 0) {
      router.push(`/diagnosis?type=adas&q=14`);
    } else {
      router.push(`/diagnosis?type=${testType}&q=${currentIndex - 1}`);
    }
  };

  const handleClickNext = async () => {
    const { roundId, data, answerRequest } = useADASStore.getState();

    if (testType === 'adas' && currentIndex === 14) {
      // adas 검사 종료시
      router.push(`/diagnosis?type=cist&q=0`);
    } else if (testType === 'cist' && currentIndex === 9) {
      // cist 검사 종료시
      window.alert('검사종료!');
    } else {
      // 다음 문항으로
      const result = await fetcher.post(`/${testType}/result/save`, {
        patient_id: id,
        round_id: roundId,
        cognitive_id: data[currentIndex].cognitive_id,
        ...answerRequest[currentIndex],
      });

      console.log(result);

      router.push(`/diagnosis?type=${testType}&q=${currentIndex + 1}`);
    }
  };

  const handleClickExit = async () => {
    const { roundId } = useADASStore.getState();

    if (window.confirm(testType + ' 검사를 종료하고 홈으로 돌아가시겠어요?')) {
      router.push('/service');
    }

    //TODO: 검사 종료 API 호출
    const result = await fetcher.post(`/${testType}/finish`, {
      patient_id: id,
      round_id: roundId,
    });
    console.log(result);
  };

  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid #ddd',
          bgcolor: 'background.paper',
          padding: '0px 40px',
          height: '65px',
        }}
      >
        <Stack
          direction='row'
          alignItems='center'
          spacing={1}
        >
          <SettingMenu />

          <Button
            variant='text'
            color='secondary'
            onClick={handleClickPrev}
            disabled={currentIndex === 0}
          >
            이전 문항
          </Button>
        </Stack>

        <Stack
          direction='row'
          gap={1}
        >
          {testType === 'cist' && currentIndex === 8 ? (
            <Button
              variant='contained'
              color='secondary'
              onClick={() => setDialogOpen(true)}
            >
              검사완료
            </Button>
          ) : (
            <>
              <Button
                variant='outlined'
                color='secondary'
                onClick={handleClickExit}
              >
                종료하기
              </Button>
              <Button
                variant='contained'
                color='secondary'
                onClick={handleClickNext}
              >
                다음 문항
              </Button>
            </>
          )}
        </Stack>
      </Box>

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
          <Stack alignItems='center'>
            <Typography variant='h6'>검사에 대한 보고서를 확인하시겠어요?</Typography>
            <Typography variant='body2'>아니요를 누르시면 홈으로 이동합니다.</Typography>
          </Stack>
          <Stack
            sx={{ width: '100%' }}
            direction='row'
            gap={1}
          >
            <Button
              onClick={() => router.push('/customer/report')}
              sx={{ width: '65%' }}
              variant='contained'
              color='secondary'
            >
              네, 확인할게요
            </Button>
            <Button
              onClick={() => router.push('/service')}
              sx={{ width: '30%' }}
              variant='outlined'
              color='secondary'
            >
              아니요
            </Button>
          </Stack>
        </Stack>
      </Dialog>
    </>
  );
}
