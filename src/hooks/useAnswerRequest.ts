import { useParams, useSearchParams } from 'next/navigation';

import { useADASStore } from './adasStore';

export const useADASQuestion = () => {
  const searchParams = useSearchParams();

  const currentIndex = parseInt(searchParams.get('q') || '');
  const testType = searchParams.get('type');

  const currentQuestion = useADASStore((s) => s.data[currentIndex]);
  const currentAnswer = useADASStore((s) => s.answerRequest[currentIndex]);
  const handleAnswerChange = useADASStore((s) => s.handleAnswerChange);

  const getFlatIndex = (idx1: number, idx2: number) => {
    const offset = currentQuestion.items.slice(0, idx1).reduce((sum, item) => sum + item.content.length, 0);
    return offset + idx2;
  };

  const handleAnswerChangeWrapper = (answerIndex: number, value: string) => {
    handleAnswerChange(currentIndex, answerIndex, parseInt(value));
  };

  return {
    testType,
    currentIndex,
    currentQuestion,
    currentAnswer,
    handleAnswerChange: handleAnswerChangeWrapper,
    getFlatIndex,
  };
};

export const useCISTQuestion = () => {
  const searchParams = useSearchParams();

  const currentIndex = parseInt(searchParams.get('q') || '');
  const testType = searchParams.get('type');

  const currentQuestion = useADASStore((s) => s.cistQuestions[currentIndex]);
  const currentAnswer = useADASStore((s) => s.cistAnswers[currentIndex]);
  const handleAnswerChange = useADASStore((s) => s.handleAnswerChange);

  // const getFlatIndex = (idx1: number, idx2: number) => {
  //   const offset = currentQuestion.items.slice(0, idx1).reduce((sum, item) => sum + item.content.length, 0);
  //   return offset + idx2;
  // };

  const handleAnswerChangeWrapper = (answerIndex: number, value: string) => {
    handleAnswerChange(currentIndex, answerIndex, parseInt(value));
  };

  return {
    testType,
    currentIndex,
    currentQuestion,
    currentAnswer,
    handleAnswerChange: handleAnswerChangeWrapper,
    // getFlatIndex,
  };
};
