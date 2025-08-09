// 'use client';

// import React from 'react';
// import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LabelList } from 'recharts';

// // 데모 데이터 (0~100 점수 가정)
// const data = [
//   { name: '지남력', average: 80, person: 75 },
//   { name: '주의력', average: 85, person: 90 },
//   { name: '시공간기능', average: 78, person: 72 },
//   { name: '집행기능', average: 82, person: 88 },
//   { name: '기억력', average: 76, person: 70 },
//   { name: '언어기능', average: 84, person: 85 },
// ];

// // 개별 가로 막대 비교 컴포넌트
// function HorizontalCompareBar({ title, average, person }: { title: string; average: number; person: number }) {
//   const chartData = [{ name: title, average, person }];

//   return (
//     <div className='chart-card'>
//       <div className='chart-title'>{title}</div>
//       <div className='chart-wrapper'>
//         <ResponsiveContainer
//           width='100%'
//           height={112}
//         >
//           <BarChart
//             data={chartData}
//             layout='vertical'
//             margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
//           >
//             <CartesianGrid strokeDasharray='3 3' />
//             <XAxis
//               type='number'
//               domain={[0, 100]}
//             />
//             <YAxis
//               type='category'
//               dataKey='name'
//               width={90}
//             />
//             <Tooltip formatter={(v: number) => `${v}`} />
//             <Legend />
//             <Bar
//               dataKey='average'
//               name='유사나이대 평균'
//               fill='#94a3b8'
//               radius={[4, 4, 4, 4]}
//             >
//               <LabelList
//                 dataKey='average'
//                 position='right'
//               />
//             </Bar>
//             <Bar
//               dataKey='person'
//               name='홍길동'
//               fill='#22c55e'
//               radius={[4, 4, 4, 4]}
//             >
//               <LabelList
//                 dataKey='person'
//                 position='right'
//               />
//             </Bar>
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

// export default function ComparisonCharts() {
//   return (
//     <div className='charts-container'>
//       <div className='charts-grid'>
//         {data.map((item) => (
//           <HorizontalCompareBar
//             key={item.name}
//             title={item.name}
//             average={item.average}
//             person={item.person}
//           />
//         ))}
//       </div>
//       <style jsx>{`
//         .charts-container {
//           width: 100%;
//           padding: 1rem;
//         }
//         .charts-heading {
//           margin-bottom: 1rem;
//           font-size: 1.25rem;
//           font-weight: 600;
//         }
//         .charts-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 1rem;
//         }
//         .chart-card {
//           border: 1px solid #e5e7eb;
//           border-radius: 0.75rem;
//           background: #fff;
//           padding: 1rem;
//           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//         }
//         .chart-title {
//           margin-bottom: 0.75rem;
//           font-size: 0.875rem;
//           color: #6b7280;
//         }
//         .chart-wrapper {
//           /* ResponsiveContainer가 자체 높이를 가지도록 숫자 height를 줬기 때문에 이 값은 선택사항입니다. */
//           width: 100%;
//         }
//       `}</style>
//     </div>
//   );
// }

// 'use client';

// import React from 'react';
// import {
//   ResponsiveContainer,
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   LabelList,
//   Cell,
// } from 'recharts';

// // 데모 데이터 (x축=항목명, y축=그룹명)
// const data = [
//   { category: '유사나이대 평균', 지남력: 80, 주의력: 85, 시공간기능: 78, 집행기능: 82, 기억력: 76, 언어기능: 84 },
//   { category: '홍길동', 지남력: 75, 주의력: 90, 시공간기능: 72, 집행기능: 88, 기억력: 70, 언어기능: 85 },
// ];

// // 하나의 차트: X축은 항목명, Y축은 그룹명(유사나이대 평균 / 홍길동)
// function HorizontalCompareBar({ dataKey }: { dataKey: string }) {
//   // 상단의 data 배열에서 해당 항목(dataKey)의 값을 뽑아 차트용 데이터로 변환
//   const getVal = (category: string, key: string) => {
//     const row = data.find((d) => d.category === category) as Record<string, number | string> | undefined;
//     if (!row) return 0;
//     const v = row[key];
//     return typeof v === 'number' ? v : 0;
//   };

//   const metric = dataKey; // 예: '지남력'
//   const chartData = [
//     { group: '유사나이대 평균', value: getVal('유사나이대 평균', metric) },
//     { group: '홍길동', value: getVal('홍길동', metric) },
//   ];

//   return (
//     <div className='chart-card'>
//       <div className='chart-title'>{metric}</div>
//       <div className='chart-wrapper'>
//         <ResponsiveContainer
//           width='100%'
//           height={112}
//         >
//           <BarChart
//             data={chartData}
//             layout='vertical'
//             margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
//           >
//             <CartesianGrid strokeDasharray='3 3' />
//             {/* X축은 숫자, 축 라벨로 항목명 표기 */}
//             <XAxis
//               type='number'
//               domain={[0, 100]}
//               label={{ value: metric, position: 'insideBottomRight', offset: -4 }}
//             />
//             {/* Y축은 카테고리(유사나이대 평균 / 홍길동) */}
//             <YAxis
//               type='category'
//               dataKey='group'
//               width={110}
//             />
//             <Tooltip
//               formatter={(v: number) => `${v}`}
//               labelFormatter={() => metric}
//             />
//             <Bar
//               dataKey='value'
//               radius={[4, 4, 4, 4]}
//             >
//               <LabelList
//                 dataKey='value'
//                 position='right'
//               />
//               {chartData.map((entry) => (
//                 <Cell
//                   key={entry.group}
//                   fill={entry.group === '유사나이대 평균' ? '#94a3b8' : '#22c55e'}
//                 />
//               ))}
//             </Bar>
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//     </div>
//   );
// }

// export default function ComparisonCharts() {
//   const categories = ['지남력', '주의력', '시공간기능', '집행기능', '기억력', '언어기능'];
//   return (
//     <div className='charts-container'>
//       <div className='charts-grid'>
//         {categories.map((cat) => (
//           <HorizontalCompareBar
//             key={cat}
//             dataKey={cat}
//           />
//         ))}
//       </div>
//       <style jsx>{`
//         .charts-container {
//           width: 100%;
//           padding: 1rem;
//         }
//         .charts-heading {
//           margin-bottom: 1rem;
//           font-size: 1.25rem;
//           font-weight: 600;
//         }
//         .charts-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 1rem;
//         }
//         .chart-card {
//           border: 1px solid #e5e7eb;
//           border-radius: 0.75rem;
//           background: #fff;
//           padding: 1rem;
//           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//         }
//         .chart-title {
//           margin-bottom: 0.75rem;
//           font-size: 0.875rem;
//           color: #6b7280;
//         }
//         .chart-wrapper {
//           width: 100%;
//         }
//       `}</style>
//     </div>
//   );
// }

// 'use client';

// import React from 'react';
// import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList, Cell } from 'recharts';

// // 데모 데이터: 한 객체에 모든 항목 점수를 넣고 category 필드로 그룹 구분
// const data = [
//   { category: '유사나이대 평균', 지남력: 80, 주의력: 85, 시공간기능: 78, 집행기능: 82, 기억력: 76, 언어기능: 84 },
//   { category: '홍길동', 지남력: 75, 주의력: 90, 시공간기능: 72, 집행기능: 88, 기억력: 70, 언어기능: 85 },
// ];

// // 하나의 차트: X축은 값(숨김), Y축은 그룹명(유사나이대 평균 / 홍길동)
// function HorizontalCompareBar({ dataKey }: { dataKey: string }) {
//   const getVal = (category: string, key: string) => {
//     const row = data.find((d) => d.category === category) as Record<string, number | string> | undefined;
//     if (!row) return 0;
//     const v = row[key];
//     return typeof v === 'number' ? v : 0;
//   };

//   const metric = dataKey;
//   const chartData = [
//     { group: '유사나이대 평균', value: getVal('유사나이대 평균', metric) },
//     { group: '홍길동', value: getVal('홍길동', metric) },
//   ];

//   return (
//     <div className='chart-card'>
//       <div className='chart-title'>{metric}</div>
//       <div className='chart-wrapper'>
//         <ResponsiveContainer
//           width='100%'
//           height={112}
//         >
//           <BarChart
//             data={chartData}
//             layout='vertical'
//             margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
//           >
//             <CartesianGrid strokeDasharray='3 3' />
//             {/* X축은 숨김 */}
//             <XAxis
//               type='number'
//               domain={[0, 100]}
//               hide
//             />
//             <YAxis
//               type='category'
//               dataKey='group'
//               width={110}
//             />
//             <Tooltip
//               formatter={(v: number) => `${v}`}
//               labelFormatter={() => metric}
//             />
//             <Bar
//               dataKey='value'
//               radius={[4, 4, 4, 4]}
//             >
//               <LabelList
//                 dataKey='value'
//                 position='right'
//               />
//               {chartData.map((entry) => (
//                 <Cell
//                   key={entry.group}
//                   fill={entry.group === '유사나이대 평균' ? '#94a3b8' : '#22c55e'}
//                 />
//               ))}
//             </Bar>
//           </BarChart>
//         </ResponsiveContainer>
//       </div>
//       <style jsx>{`
//         .chart-title {
//           text-align: center;
//           margin-bottom: 0.75rem;
//           /* font-size: 0.875rem; */
//           /* color: #6b7280; */
//         }
//       `}</style>
//     </div>
//   );
// }

// export default function ComparisonCharts() {
//   const categories: (keyof (typeof data)[0])[] = ['지남력', '주의력', '시공간기능', '집행기능', '기억력', '언어기능'];
//   return (
//     <div className='charts-container'>
//       <div className='charts-grid'>
//         {categories.map((cat) => (
//           <HorizontalCompareBar
//             key={cat}
//             dataKey={cat}
//           />
//         ))}
//       </div>
//       <style jsx>{`
//         .charts-container {
//           width: 100%;
//           padding: 1rem;
//         }
//         .charts-heading {
//           margin-bottom: 1rem;
//           font-size: 1.25rem;
//           font-weight: 600;
//         }
//         .charts-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 1rem;
//         }
//         .chart-card {
//           border: 1px solid #e5e7eb;
//           border-radius: 0.75rem;
//           background: #fff;
//           padding: 1rem;
//           box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
//         }
//         .chart-title {
//           margin-bottom: 0.75rem;
//           font-size: 0.875rem;
//           color: #6b7280;
//         }
//         .chart-wrapper {
//           width: 100%;
//         }
//       `}</style>
//     </div>
//   );
// }
'use client';

import React, { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LabelList, Cell } from 'recharts';

// ===== 타입 정의 =====
export type ComparisonLabel = '유사나이대 평균' | '직전회차';
export type Row = { category: string } & Record<string, number | string>;

export type ComparisonChartsProps = {
  /** 외부에서 주입되는 원본 데이터. 길이 2를 권장: [비교대상, 홍길동] */
  data: Row[];
  /** 어떤 비교 대상인지(셀렉트 박스 값). 부모가 제어 */
  compareWith: ComparisonLabel;
  /** 셀렉트 변경 시 부모로 알림 */
  onChangeCompare: (v: ComparisonLabel) => void;
  /** 새로고침/재생성 버튼 클릭 시 부모로 알림(데이터 갱신 트리거) */
  onRegenerate?: () => void;
  /** 차트에 사용할 지표 목록(열 이름). 기본 6개 */
  metrics?: string[];
  /** 점수 범위. 기본 [0,100] */
  domain?: [number, number];
};

const DEFAULT_METRICS = ['지남력', '주의력', '시공간기능', '집행기능', '기억력', '언어기능'];

// 하나의 가로 막대 비교 차트(항목 1개)
function HorizontalCompareBar({
  dataKey,
  data,
  compareWith,
  domain = [0, 100],
}: {
  dataKey: string;
  data: Row[];
  compareWith: ComparisonLabel;
  domain?: [number, number];
}) {
  const getVal = (category: string, key: string) => {
    const row = data.find((d) => d.category === category) as Row | undefined;
    if (!row) return 0;
    const v = row[key];
    return typeof v === 'number' ? v : 0;
  };

  const metric = dataKey;
  const chartData = useMemo(
    () => [
      { group: compareWith, value: getVal(compareWith, metric) },
      { group: '홍길동', value: getVal('홍길동', metric) },
    ],
    [compareWith, data, metric]
  );

  return (
    <div className='chart-card'>
      <div className='chart-title'>{metric}</div>
      <div className='chart-wrapper'>
        <ResponsiveContainer
          width='100%'
          height={112}
        >
          <BarChart
            data={chartData}
            layout='vertical'
            margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
          >
            <CartesianGrid strokeDasharray='3 3' />
            {/* X축은 숨김 */}
            <XAxis
              type='number'
              domain={domain}
              hide
            />
            <YAxis
              type='category'
              dataKey='group'
              width={110}
            />
            <Tooltip
              formatter={(v: number) => `${v}`}
              labelFormatter={() => metric}
            />
            <Bar
              dataKey='value'
              radius={[4, 4, 4, 4]}
            >
              <LabelList
                dataKey='value'
                position='right'
              />
              {chartData.map((entry) => (
                <Cell
                  key={entry.group}
                  fill={entry.group === compareWith ? '#94a3b8' : '#22c55e'}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default function ComparisonCharts({
  data,
  compareWith,
  onChangeCompare,
  onRegenerate,
  metrics = DEFAULT_METRICS,
  domain = [0, 100],
}: ComparisonChartsProps) {
  return (
    <div className='charts-container'>
      {/* <header className='charts-header'>
        <div className='toolbar'>
          <label
            className='sr-only'
            htmlFor='compare-select'
          >
            비교 대상
          </label>
          <select
            id='compare-select'
            value={compareWith}
            onChange={handleSelect}
          >
            <option value='유사나이대 평균'>유사나이대와 비교</option>
            <option value='직전회차'>직전회차와 비교</option>
          </select>
          {onRegenerate && (
            <button
              type='button'
              onClick={onRegenerate}
            >
              데이터 새로고침
            </button>
          )}
        </div>
      </header> */}

      <div className='charts-grid'>
        {metrics.map((m) => (
          <HorizontalCompareBar
            key={m}
            dataKey={m}
            data={data}
            compareWith={compareWith}
            domain={domain}
          />
        ))}
      </div>

      <style jsx>{`
        .charts-container {
          width: 100%;
          padding: 1rem;
        }
        .charts-header {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .charts-heading {
          margin: 0;
          font-size: 1.125rem;
          font-weight: 600;
        }
        .toolbar {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }
        .toolbar select,
        .toolbar button {
          height: 34px;
          border-radius: 8px;
          border: 1px solid #e5e7eb;
          background: #fff;
          padding: 0 10px;
          font-size: 14px;
        }
        .toolbar button {
          cursor: pointer;
        }
        .charts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
        }
        .chart-card {
          border: 1px solid #e5e7eb;
          border-radius: 0.75rem;
          background: #fff;
          padding: 1rem;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        }
        .chart-title {
          margin-bottom: 0.75rem;
          font-size: 0.875rem;
          color: #6b7280;
        }
        .chart-wrapper {
          width: 100%;
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        }
      `}</style>
    </div>
  );
}
