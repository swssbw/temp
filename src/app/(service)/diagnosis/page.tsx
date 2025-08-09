/* eslint-disable react/jsx-key */
'use client';

import { JSX, use, useEffect } from 'react';

import { CISTData } from '@/data/cist1';
import { ADASData, useADASStore } from '@/hooks/adasStore';
import fetcher from '@/lib/fetcher';

import ADAS05 from './components/question-adas/05';
import ADAS06 from './components/question-adas/06';
import ADAS07 from './components/question-adas/07';
import ADAS08 from './components/question-adas/08';
import ADAS10 from './components/question-adas/10';
import ADAS11 from './components/question-adas/11';
import ConfigurationExecution from './components/question-adas/ConfigurationExecution';
import ExecutionOrders from './components/question-adas/ExecutionOrders';
import Result from './components/question-adas/Result';
import WordReminder from './components/question-adas/WordReminder';
import CIST01 from './components/question-cist/01';
import CIST02 from './components/question-cist/02';
import CIST03 from './components/question-cist/03';
import CIST04 from './components/question-cist/04';
import CIST05 from './components/question-cist/05';
import CIST06 from './components/question-cist/06';
import CIST07 from './components/question-cist/07';
import CIST08 from './components/question-cist/08';
import CISTRESULT from './components/question-cist/Result';

const ComponentsMap: Record<string, JSX.Element[]> = {
  adas: [
    <WordReminder />,
    <WordReminder />,
    <WordReminder />,
    <ExecutionOrders />,
    <ConfigurationExecution />,
    <WordReminder />,
    <ADAS05 />,
    <ADAS06 />,
    <ADAS07 />,
    <ADAS08 />,
    <ADAS10 />,
    <ADAS11 />,
    <ADAS11 />,
    <ADAS11 />,
    <Result />,
  ],
  cist: [
    <CIST01 />,
    <CIST02 />,
    <CIST03 />,
    <CIST04 />,
    <CIST05 />,
    <CIST06 />,
    <CIST07 />,
    <CIST08 />,
    <CISTRESULT />,
  ],
};

export default function Page({ searchParams }: { searchParams: Promise<{ type: string; q: string }> }) {
  const { type, q } = use(searchParams);
  const currentIndex = parseInt(q);

  const data = useADASStore((s) => s.data);

  const getTestData = async () => {
    // const { data: adas } = await fetcher.get<ADASData[]>('/adas/all');

    const [{ data: adas }, { data: cist }] = await Promise.all([
      fetcher.get<ADASData[]>('/adas/all'),
      fetcher.get<CISTData[]>('/cist/all'),
    ]);

    useADASStore.setState({ data: adas });
    useADASStore.setState({ cistQuestions: cist });
  };

  useEffect(() => {
    getTestData();
  }, []);

  if (data.length === 0) return;

  return ComponentsMap[type][currentIndex];
}
