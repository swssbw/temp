'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Box, Typography, Stack } from '@mui/material';

const menuItems = [
  { text: '인지 기능 평가', path: '/service' },
  { text: '재활 콘텐츠', path: '/rehab/0' },
  { text: '고객 관리', path: '/customer' },
  { text: '방문 일정 조회', path: '/schedule' },
];

export default function MoaLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <Stack
      direction='column'
      sx={{ width: '100%', height: '100vh', overflow: 'hidden' }}
    >
      {/* 상단 네비게이션 바 */}
      <Stack
        direction='row'
        alignItems='center'
        justifyContent='center'
        sx={{
          height: '60px',
          padding: '0 24px',
          backgroundColor: '#fdfbf6',
          borderBottom: '1px solid #ddd',
          flexShrink: 0,
        }}
      >
        {/* 텍스트 로고만 */}
        <Typography
          variant='h5'
          sx={{
            fontFamily: 'TmoneyRoundWindExtraBold',
            color: '#707070',
            position: 'absolute',
            left: '24px',
          }}
        >
          모아
        </Typography>

        {/* 메뉴 목록 */}
        <Stack
          direction='row'
          gap={2}
        >
          {menuItems.map((item) => {
            const isActive = pathname.startsWith(item.path);
            return (
              <Link
                href={item.path}
                key={item.path}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <Box
                  sx={{
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: isActive ? '#efebe0' : 'transparent',
                    transition: 'background 0.2s',
                  }}
                >
                  <Typography fontWeight={600}>{item.text}</Typography>
                </Box>
              </Link>
            );
          })}
        </Stack>
      </Stack>

      {/* ✅ 콘텐츠 영역 */}
      <Box
        sx={{
          position: 'relative',
          flex: 1,
          overflow: 'auto',
          padding: '40px',
        }}
      >
        {children}
      </Box>
    </Stack>
  );
}
