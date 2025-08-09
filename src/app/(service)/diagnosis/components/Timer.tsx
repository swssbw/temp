'use client';

import { useEffect, useRef, useState } from 'react';

import { LinearProgress } from '@mui/material';

export default function Timer({
  started,
  totalTime,
  onEnd,
}: {
  started: boolean;
  totalTime: number;
  onEnd: () => void;
}) {
  const [timeLeft, setTimeLeft] = useState(totalTime);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setTimeLeft(totalTime); // totalTime이 바뀌면 타이머 초기화
  }, [totalTime]);

  // 타이머 시작 / 정지 제어
  useEffect(() => {
    if (started && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setTimeLeft(totalTime);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [started]);

  // timeLeft가 0이 되면 종료 처리
  useEffect(() => {
    if (timeLeft === 0 && started) {
      onEnd();
    }
  }, [timeLeft, started, onEnd]);

  return (
    <LinearProgress
      variant='determinate'
      value={(timeLeft / totalTime) * 100}
      sx={{
        height: 10,
        borderRadius: 5,
        mb: 2,
        backgroundColor: '#f0f0f0',
        '& .MuiLinearProgress-bar': {
          transition: 'width 1s linear',
        },
      }}
      color={timeLeft < 10 ? 'error' : 'secondary'}
    />
  );
}
