'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

import SettingsIcon from '@mui/icons-material/Settings';
import { IconButton, Menu, MenuItem } from '@mui/material';

import { useDiagnosisStore } from '@/hooks/diagnosisStore';

export default function SettingMenu() {
  const router = useRouter();
  const { setBaseFontSize } = useDiagnosisStore();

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

  return (
    <>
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
    </>
  );
}
