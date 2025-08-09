'use client';

import { useRouter, useParams } from 'next/navigation';
import React from 'react';

import SettingsIcon from '@mui/icons-material/Settings';
import { Box, Button, Stack, IconButton, Menu, MenuItem } from '@mui/material';

import { useDiagnosisStore } from '@/hooks/diagnosisStore';

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  const { setBaseFontSize } = useDiagnosisStore();
  const router = useRouter();
  const params = useParams<{ index: string }>();

  const currentIndex = parseInt(params.index);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleGoHome = () => {
    router.push('/service');
    handleClose();
  };

  const handleSetLargeFont = () => {
    setBaseFontSize(20);
    handleClose();
  };

  const handleSetNormalFont = () => {
    setBaseFontSize(18);
    handleClose();
  };

  const handleClickPrev = () => {
    router.push(`/rehab/${currentIndex - 1}`);
  };

  const handleClickNext = () => {
    router.push(`/rehab/${currentIndex + 1}`);
  };

  return (
    <Box sx={{ display: 'flex', height: '100dvh', width: '100dvw', flexDirection: 'column' }}>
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
          <IconButton
            id='settings-button'
            aria-controls={open ? 'settings-menu' : undefined}
            aria-haspopup='true'
            aria-expanded={open ? 'true' : undefined}
            onClick={handleClick}
          >
            <SettingsIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          </IconButton>
          <Menu
            id='settings-menu'
            anchorEl={anchorEl}
            open={open}
            onClose={handleClose}
          >
            <MenuItem onClick={handleGoHome}>홈으로 가기</MenuItem>
            <MenuItem onClick={handleSetLargeFont}>큰 글씨 보기</MenuItem>
            <MenuItem onClick={handleSetNormalFont}>보통 글씨 보기</MenuItem>
          </Menu>

          <Button
            variant='text'
            color='secondary'
            onClick={handleClickPrev}
            disabled={currentIndex === 0}
          >
            이전 문항
          </Button>
        </Stack>

        {currentIndex === 3 ? (
          <Button
            variant='contained'
            color='secondary'
            onClick={() => {
              if (confirm('재활콘텐츠를 종료하시겠어요?')) {
                router.push('/service');
              }
            }}
          >
            종료하기
          </Button>
        ) : (
          <Button
            variant='contained'
            color='secondary'
            onClick={handleClickNext}
          >
            다음 문항
          </Button>
        )}
      </Box>
      <Box sx={{ flex: 1, overflowY: 'auto' }}>{children}</Box>
    </Box>
  );
}
