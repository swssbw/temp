import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

// CIST 데이터 타입 정의
export type CISTItem = {
  question?: string;
  desc?: string;
  subQuestion?: string[];
  src?: string[];
};

export type CISTData = {
  cognitive_id: number;
  cognitive_name: string;
  testId: string;
  items: CISTItem[];
};

export type ADASItem = {
  name?: string;
  description: string[];
  instructions: { situation: string; script: string }[];
  content: {
    name: string;
    hint?: string;
    src?: string;
    isAnswer?: boolean;
  }[];
};

export type ADASData = {
  cognitive_id: number;
  cognitive_name: string;
  testId: number;
  items: ADASItem[];
  total?: number;
};

interface AnswerRequest {
  answer: number[];
  progress: boolean;
}

export const totalValueList = [10, 10, 10, 5, 5, 10, 17, 5, 8, 12, 5, 5, 5, 5, 5];
export const answerLengthList = [10, 10, 10, 5, 4, 10, 17, 5, 8, 12, 24, 1, 1, 1, 1];

interface State {
  roundId: string;
  data: ADASData[];
  answerRequest: AnswerRequest[];
  cistQuestions: CISTData[];
  cistAnswers: AnswerRequest[];
  handleAnswerChange: (index: number, answerIndex: number, value: number) => void;
}

const initialAnswerRequest: AnswerRequest[] = answerLengthList.map((count, index) => ({
  answer: Array(count).fill(1),
  progress: true,
  total: totalValueList[index],
}));

export const cistAnswerLenghtList = [5, 3, 2, 3, 5, 4, 1];
const cistTotalValueList = [5, 3, 2, 4, 10, 4, 2];

const initialCISTAnswer: AnswerRequest[] = cistAnswerLenghtList.map((count, index) => ({
  answer: Array(count).fill(1),
  progress: true,
  total: cistTotalValueList[index],
}));

export const useADASStore = create<State>()(
  devtools((set) => ({
    roundId: 'ADAS_01',
    data: [],
    answerRequest: initialAnswerRequest,
    handleAnswerChange: (index, answerIndex, value) =>
      set((state) => {
        const updatedAnswer = [...state.answerRequest[index].answer];
        updatedAnswer[answerIndex] = value;

        const updatedRequest = [...state.answerRequest];
        updatedRequest[index] = {
          ...updatedRequest[index],
          answer: updatedAnswer,
        };

        return { answerRequest: updatedRequest };
      }),

    cistQuestions: [],
    cistAnswers: initialCISTAnswer,
  }))
);
