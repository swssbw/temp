'use client';

import { useParams } from 'next/navigation';
import { useState } from 'react';

import { Stack, Typography } from '@mui/material';

import { data as cist1 } from '@/data/cist1';
import { useCISTQuestion } from '@/hooks/useAnswerRequest';

import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';

export default function CIST02() {
  const { currentIndex, currentQuestion, currentAnswer, handleAnswerChange } = useCISTQuestion();
  console.log(currentQuestion);

  const data = cist1[currentIndex];
  console.log(data);

  const [highlighted, setHighlighted] = useState<Set<string>>(new Set());

  const toggleHighlight = (key: string) => {
    setHighlighted((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  if (!data) return;

  return (
    <Stack
      p={5}
      gap={3}
    >
      <SectionCard>
        <SectionTitle data={data} />

        {data.items.map((item, itemIndex) => (
          <Stack
            gap={1}
            key={itemIndex}
          >
            <Typography>{item.question}</Typography>
            <Stack
              direction='row'
              gap={2}
              flexWrap='wrap'
            >
              {item.subQuestion?.map((sq, sqIndex) => {
                const key = `${itemIndex}-${sqIndex}`;
                const isHighlighted = highlighted.has(key);

                return (
                  <Typography
                    key={key}
                    fontSize='1.2rem'
                    fontWeight='bold'
                    sx={{
                      px: 1,
                      borderRadius: 1,
                      backgroundColor: isHighlighted ? 'yellow' : 'transparent',
                      transition: 'background-color 0.2s ease',
                    }}
                    onClick={() => toggleHighlight(key)}
                  >
                    {sq}
                  </Typography>
                );
              })}
            </Stack>
          </Stack>
        ))}
        <Typography color='textSecondary'>점수 없음 (단, 순서 상관없이 대상자가 말한 단어에 ○표)</Typography>
      </SectionCard>
    </Stack>
  );
}
