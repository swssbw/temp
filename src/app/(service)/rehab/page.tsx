'use client';

import { motion, AnimatePresence } from 'framer-motion';
import React, { useState } from 'react';

import { Box, Typography, Stack } from '@mui/material';

import QuizResultBox from './components/ResultBox';

type Word = string;

type Area = {
  id: string;
  top: number;
  left: number;
  width: number;
  height: number;
};

type PlacedWords = {
  [areaId: string]: Word | null;
};

const App: React.FC = () => {
  const [showResult, setShowResult] = useState(false);

  const initialWords: Word[] = ['소금물', '솔잎', '찬물', '밤', '쑥'];
  const [wordPool, setWordPool] = useState<Word[]>(initialWords);
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  const areas: Area[] = [
    { id: 'area1', top: 37, left: 48, width: 45, height: 40 },
    { id: 'area2', top: 171, left: 254, width: 90, height: 40 },
    { id: 'area3', top: 370, left: 197, width: 45, height: 40 },
    { id: 'area4', top: 198, left: 625, width: 68, height: 40 },
    { id: 'area5', top: 327, left: 540, width: 68, height: 40 },
  ];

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

    const allFilled = Object.values(updated).filter((w) => w !== null).length === areas.length;
    if (allFilled) {
      setShowResult(true);
    }
  };

  return (
    <Stack
      gap={3}
      p={5}
      alignItems='center'
    >
      <Stack
        gap={2}
        alignItems='center'
      >
        <Stack
          direction='row'
          alignItems='center'
          justifyContent='space-between'
          sx={{
            border: '1px solid #ddd',
            padding: 3,
            height: 93,
            minWidth: 700,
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
                }}
              >
                {word}
              </motion.div>
            ))}
          </Stack>

          <Box />
        </Stack>
      </Stack>

      <Box
        sx={{
          position: 'relative',
          width: 800,
          height: 500,
          backgroundImage: "url('/rehab1.png')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {areas.map((area: Area) => (
          <Stack
            justifyContent='center'
            alignItems='center'
            key={area.id}
            onClick={() => handleAreaClick(area.id)}
            sx={{
              position: 'absolute',
              top: area.top,
              left: area.left,
              width: area.width,
              height: area.height,
              border: '2px dashed #888',
              borderRadius: 0.5,
              bgcolor: '#f0f0f0',
              textAlign: 'center',
              fontWeight: 'bold',
              fontSize: '1.2rem',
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

      <QuizResultBox
        open={showResult}
        onClose={() => setShowResult(false)}
      />
    </Stack>
  );
};

export default App;
