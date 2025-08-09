'use client';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

import { Box, Stack, TextField, Button, Typography } from '@mui/material';

import Logocopy from '@/components/logo';
import { useGlobalStore } from '@/hooks/globalStore';
import fetcher from '@/lib/fetcher';

export default function Home() {
  const router = useRouter();

  const [id, setId] = useState('');
  const [password, setPassword] = useState('');

  const setManagerInfo = useGlobalStore((state) => state.setManagerInfo);

  const handleLoginClick = async () => {
    //TODO: 입력값으로 로그인 할 수 있게 코드 변경
    const response = await fetcher.post('/login', {
      username: 'testuser',
      password: 'password123',
    });

    if (!response.data) {
      alert('로그인 실패');
    }

    router.push('/service');
    setManagerInfo({ name: id, id });
  };

  return (
    <Box
      display='flex'
      flexDirection='column'
      alignItems='center'
      justifyContent='center'
      minHeight='100dvh'
      position='relative'
      sx={{ backgroundColor: '#fdfbf6', overflow: 'hidden' }}
    >
      <Stack
        p={5}
        sx={{
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(255, 255, 255, 0.47)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
          borderRadius: '20px',
          zIndex: 4,
        }}
      >
        <Stack
          gap={2}
          alignItems='center'
          sx={{ width: '280px', zIndex: 1 }}
        >
          <Stack alignItems='center'>
            <Logocopy />
            <Typography
              variant='h1'
              sx={{
                fontFamily: 'TmoneyRoundWindExtraBold',
                color: '#707070',
                fontSize: '3rem',
              }}
            >
              모아
            </Typography>
          </Stack>
          <TextField
            type='text'
            label='아이디'
            variant='outlined'
            fullWidth
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
          <TextField
            type='password'
            label='비밀번호'
            variant='outlined'
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Button
            // href='/service'
            variant='contained'
            fullWidth
            size='medium'
            onClick={handleLoginClick}
          >
            로그인
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
