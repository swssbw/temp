'use client';

import { motion, AnimatePresence } from 'framer-motion';

import { Box, Paper, Typography, Button } from '@mui/material';

type Props = {
  open: boolean;
  onClose?: () => void;
};

export default function QuizResultBox({ open, onClose }: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Dimmed Background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              backgroundColor: 'rgba(0,0,0,0.5)',
              zIndex: 999,
            }}
          />

          {/* Center positioning wrapper */}
          <Box
            sx={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 1000,
            }}
          >
            {/* Animate inner content only */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Paper
                sx={{
                  p: 4,
                  borderRadius: '24px',
                  textAlign: 'center',
                  minWidth: 300,
                }}
              >
                <Typography
                  variant='h4'
                  color='success.main'
                >
                  🎉 완료!
                </Typography>
                <Button
                  variant='contained'
                  onClick={onClose}
                  sx={{ mt: 2 }}
                >
                  확인
                </Button>
              </Paper>
            </motion.div>
          </Box>
        </>
      )}
    </AnimatePresence>
  );
}
