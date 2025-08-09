import { Box } from '@mui/material';

import GNB from './components/GNB';

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'flex', height: '100dvh', width: '100dvw', flexDirection: 'column' }}>
      <GNB />
      <Box sx={{ flex: 1, overflowY: 'auto', background: '#f9f8f8' }}>{children}</Box>
    </Box>
  );
}
