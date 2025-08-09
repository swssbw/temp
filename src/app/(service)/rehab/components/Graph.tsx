'use client';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';

import { Stack } from '@mui/material';

const ICONS: string[] = ['/stickers/0.png', '/stickers/1.png', '/stickers/2.png', '/stickers/3.png'];
const GRID_ROWS = 10;
const GRID_COLS = ICONS.length;

interface Sticker {
  row: number;
  col: number;
}

export default function StickerBoard() {
  const [stickers, setStickers] = useState<Sticker[]>([]);

  const isStickerVisible = (row: number, col: number) => {
    return stickers.some((s) => s.row === row && s.col === col);
  };

  const handleClick = (col: number, row: number) => {
    setStickers((prev) => {
      const exists = prev.find((s) => s.row === row && s.col === col);
      if (exists) {
        return prev.filter((s) => !(s.row === row && s.col === col));
      } else {
        return [...prev, { row, col }];
      }
    });
  };

  return (
    <Stack
      justifyContent='center'
      alignItems='center'
    >
      <div style={{ position: 'relative', padding: 20 }}>
        <div
          style={{
            position: 'relative',
            width: 512,
            height: 512,
            display: 'grid',
            gridTemplateRows: `repeat(${GRID_ROWS}, 1fr)`,
            gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
          }}
        >
          {Array.from({ length: GRID_ROWS * GRID_COLS }).map((_, i) => {
            const row = GRID_ROWS - 1 - Math.floor(i / GRID_COLS);
            const col = i % GRID_COLS;
            const icon = ICONS[col % ICONS.length];
            const isVisible = isStickerVisible(row, col);

            return (
              <div
                key={i}
                onClick={() => handleClick(col, row)}
                style={{
                  border: '1px solid rgba(0,0,0,0.2)',
                  boxSizing: 'border-box',
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                <AnimatePresence>
                  {isVisible && (
                    <motion.div
                      key={`${row}-${col}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      style={{
                        width: 40,
                        height: 40,
                      }}
                    >
                      <Image
                        src={icon}
                        alt='sticker'
                        width={40}
                        height={40}
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </Stack>
  );
}
