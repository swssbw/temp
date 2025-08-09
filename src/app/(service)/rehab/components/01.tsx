'use client';

import { motion, AnimatePresence } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

import { Box, Typography, Stack } from '@mui/material';

type Word = string;

type Marker = {
  id: string;
  x: number; // 비율 값 (0~1)
  y: number; // 비율 값 (0~1)
  width: number;
  height: number;
};

type PlacedWords = {
  [areaId: string]: Word | null;
};

const markers: Marker[] = [
  { id: '1', x: 0.128, y: 0.319, width: 43, height: 45 },
  { id: '2', x: 0.34625, y: 0.42016094875052945, width: 85, height: 45 },
  { id: '3', x: 0.28791666666666665, y: 0.5692503176620076, width: 40, height: 45 },
  { id: '4', x: 0.74125, y: 0.4396073881737657, width: 65, height: 45 },
  { id: '5', x: 0.65125, y: 0.5356610132036904, width: 63, height: 45 },
];

export default function Rehab01() {
  const containerRef = useRef<HTMLDivElement>(null);
  // const [size, setSize] = useState({ width: 0, height: 0 });

  // useEffect(() => {
  //   const updateSize = () => {
  //     if (containerRef.current) {
  //       const { width, height } = containerRef.current.getBoundingClientRect();
  //       setSize({ width, height });
  //     }
  //   };

  //   updateSize();
  //   window.addEventListener('resize', updateSize);
  //   return () => window.removeEventListener('resize', updateSize);
  // }, []);

  const initialWords: Word[] = ['소금물', '솔잎', '찬물', '밤', '쑥'];
  const [wordPool, setWordPool] = useState<Word[]>(initialWords);
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  const [placedWords, setPlacedWords] = useState<PlacedWords>({});

  const handleWordClick = (word: Word): void => {
    setSelectedWord((prev) => (prev === word ? null : word));
  };

  const handleAreaClick = (areaId: string): void => {
    const updated: PlacedWords = { ...placedWords };

    const removedWord = updated[areaId];
    if (removedWord) {
      setWordPool((prev) => [...prev, removedWord]);
      updated[areaId] = null;
    }

    if (selectedWord) {
      updated[areaId] = selectedWord;
      setWordPool((prev) => prev.filter((w) => w !== selectedWord));
      setSelectedWord(null);
    }

    setPlacedWords(updated);
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current!.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    console.log('비율 좌표:', x, y); // 0~1
  };

  return (
    <Stack
      gap={3}
      alignItems='center'
    >
      <Box
        ref={containerRef}
        onClick={handleClick}
        sx={{
          position: 'relative',
          width: '900px', // 딱 맞는사이즈는 900
          aspectRatio: '1654/2339',
          backgroundImage: "url('/rehab/rehab01.png')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
          sx={{
            position: 'absolute',
            top: '20.8%',
            left: '14.3%',
            border: '1px solid #ddd',
            background: 'white',
            padding: 3,
            height: 93,
            width: 650,
          }}
        >
          <Typography variant='h5'>보기</Typography>

          <Stack
            direction='row'
            gap={2}
          >
            {wordPool.map((word: Word) => (
              <motion.div
                key={word}
                animate={{
                  scale: selectedWord === word ? 1.1 : 1,
                  backgroundColor: selectedWord === word ? '#cce' : '#eee',
                }}
                transition={{ duration: 0.3 }}
                onClick={() => handleWordClick(word)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 8,
                  cursor: 'pointer',
                  fontWeight: 'bold',
                  fontSize: '24px',
                }}
              >
                {word}
              </motion.div>
            ))}
          </Stack>
        </Stack>

        {markers.map((area: Marker) => (
          <Stack
            justifyContent='center'
            alignItems='center'
            key={area.id}
            onClick={() => handleAreaClick(area.id)}
            sx={{
              position: 'absolute',
              top: `${area.y * 100}%`,
              left: `${area.x * 100}%`,
              width: area.width,
              height: area.height,
              border: '2px dashed #888',
              borderRadius: 0.5,
              bgcolor: '#f0f0f0',
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: '30px',
              cursor: 'pointer',
            }}
          >
            <AnimatePresence mode='wait'>
              {placedWords[area.id] != null && (
                <motion.div
                  key={`${area.id}-${placedWords[area.id]}`}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {placedWords[area.id]}
                </motion.div>
              )}
            </AnimatePresence>
          </Stack>
        ))}
      </Box>
    </Stack>
  );
}
