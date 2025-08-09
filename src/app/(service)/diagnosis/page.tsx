export const dynamic = 'force-dynamic'; // SSG 프리렌더 회피 (빌드 에러 방지에 도움)

import Content from './_content';

export default async function Page({ searchParams }: { searchParams: Promise<{ q: string; type: 'adas' | 'cist' }> }) {
  const { q = '0', type } = await searchParams;

  // const currentIndex = Number(searchParams.q ?? '0');

  // 유효성 가드
  // const safeIndex = Number.isFinite(currentIndex) ? currentIndex : 0;

  return (
    <Content
      currentIndex={parseInt(q)}
      type={type as 'adas' | 'cist'}
    />
  );
}
