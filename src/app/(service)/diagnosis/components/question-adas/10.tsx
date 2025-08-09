'use client';

import { memo, useCallback, useState } from 'react';

import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import RefreshIcon from '@mui/icons-material/Refresh';
import { Button, Divider, Grid, Stack, Typography } from '@mui/material';

import { useADASQuestion } from '@/hooks/useAnswerRequest';

import { ContentButton } from '../ContentButton';
import FullScreenModal from '../FullScreenModal';
import { Description, Instruction } from '../Instruction';
import SectionCard from '../SectionCard';
import SectionTitle from '../SectionTitle';
import Timer from '../Timer';
import Unresolved from '../Unresolved';

export default function ADAS10() {
  const { currentQuestion, handleAnswerChange } = useADASQuestion();

  const [contentModalOpen, setContentModalOpen] = useState(false);
  const [clickedIndexes, setClickedIndexes] = useState<Set<number>>(new Set());

  const initialGameData = {
    type: '',
    totalTime: 0,
    targetList: [],
    numberList: [],
    gridCols: 0,
  };

  const [gameData, setGameData] = useState<{
    type: string;
    totalTime: number;
    numberList: string[];
    targetList: string[];
    gridCols: number;
  }>(initialGameData);

  const [started, setStarted] = useState(false);

  const practiceTargetList = currentQuestion.items[0].content[0].name.split(' ');
  const practiceNumberList = currentQuestion.items[0].content[1].name.split(' ');
  const testTargetList = currentQuestion.items[1].content[0].name.split(' ');
  const testNumberList = currentQuestion.items[1].content[1].name.split(' ');

  // 게임시작
  const handleStart = () => {
    setClickedIndexes(new Set());
    setStarted(true);
  };

  const handleClick = useCallback((index: number) => {
    setClickedIndexes((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  }, []);

  // 결과 계산
  const getResults = () => {
    if (gameData.type !== 'test') return;

    const selectedNumbers = [...clickedIndexes].map((i) => testNumberList[i]);
    const correct = selectedNumbers.filter((n) => testTargetList.includes(n)).length;
    handleAnswerChange(0, String(correct));
  };

  const handleClickOpen = (type: string) => {
    setDataByType(type);
    setContentModalOpen(true);
  };

  const setDataByType = (type: string) => {
    if (type === 'practice') {
      setGameData({
        type,
        totalTime: 30,
        targetList: practiceTargetList,
        numberList: practiceNumberList,
        gridCols: 5,
      });
    }

    if (type === 'test') {
      setGameData({
        type,
        totalTime: 45,
        targetList: testTargetList,
        numberList: testNumberList,
        gridCols: 12,
      });
    }
  };

  const handleResetClick = () => {
    setClickedIndexes(new Set());
    setStarted(false);
  };

  // 완료 눌렀을때
  const handleClose = () => {
    setContentModalOpen(false);
    handleResetClick();
    getResults();
  };

  if (!currentQuestion) return;

  return (
    <>
      <Stack
        p={5}
        gap={3}
      >
        <SectionCard>
          <SectionTitle data={currentQuestion} />

          <Description item={currentQuestion.items[0].description.join(`\\n`)} />

          {currentQuestion.items[0].instructions.map((item) => (
            <Instruction
              item={item}
              key={item.situation}
            />
          ))}

          <Stack
            direction='row'
            gap={3}
          >
            <ContentButton
              title='숫자 지우기 - 연습하기'
              handleClickOpen={() => handleClickOpen('practice')}
            />
            <ContentButton
              color='success'
              title='숫자 지우기 - 검사하기'
              handleClickOpen={() => handleClickOpen('test')}
            />
          </Stack>
        </SectionCard>

        <Divider variant='middle' />

        <Unresolved />
      </Stack>

      <FullScreenModal
        handleClose={handleClose}
        open={contentModalOpen}
      >
        <Stack
          gap={3}
          alignItems='center'
        >
          <Stack>
            {!started ? (
              <Button
                startIcon={<PlayArrowIcon />}
                variant='contained'
                color='secondary'
                onClick={handleStart}
              >
                시작하기
              </Button>
            ) : (
              <>
                <Button
                  startIcon={<RefreshIcon />}
                  color='secondary'
                  variant='outlined'
                  onClick={handleResetClick}
                >
                  다시하기
                </Button>
              </>
            )}
          </Stack>
          <Typography variant='h4'>
            {gameData.targetList[0]} 및 {gameData.targetList[1]}을 지워보세요.
          </Typography>

          <Stack>
            <Timer
              started={started}
              totalTime={gameData.totalTime}
              onEnd={() => alert('⏰ 시간 종료!')}
            />
            <Grid
              columns={gameData.gridCols}
              container
              sx={{
                background: '#FFF',
                '--Grid-borderWidth': '1px',
                borderTop: 'var(--Grid-borderWidth) solid',
                borderLeft: 'var(--Grid-borderWidth) solid',
                borderColor: 'divider',
                '& > div': {
                  borderRight: 'var(--Grid-borderWidth) solid',
                  borderBottom: 'var(--Grid-borderWidth) solid',
                  borderColor: 'divider',
                },
              }}
            >
              {gameData.numberList.map((num, index) => (
                <Tile
                  key={index}
                  number={num}
                  index={index}
                  onClick={handleClick}
                  isClicked={clickedIndexes.has(index)}
                />
              ))}
            </Grid>
          </Stack>
        </Stack>
      </FullScreenModal>
    </>
  );
}

const Tile = memo(function Tile(props: {
  index: number;
  number: string;
  onClick: (index: number) => void;
  isClicked: boolean;
}) {
  const { index, number, onClick, isClicked } = props;

  return (
    <Grid
      size={0.5}
      key={index}
      onClick={() => onClick(index)}
    >
      <Stack
        alignItems='center'
        justifyContent='center'
        sx={{
          fontFamily: 'TmoneyRoundWindExtraBold',
          fontSize: '24px',
          cursor: 'pointer',
          color: isClicked ? '#eee' : 'black',
        }}
      >
        {number}
      </Stack>
    </Grid>
  );
});
