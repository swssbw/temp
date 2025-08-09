import Rehab01 from '../components/01';
import Rehab02 from '../components/02';
import Rehab03 from '../components/03';
import Rehab04 from '../components/04';

export default async function Diagnosis({ params }: { params: Promise<{ index: string }> }) {
  const { index } = await params;
  const currentPageIndex = parseInt(index);

  return (
    <>
      {currentPageIndex === 0 && <Rehab02 />}
      {currentPageIndex === 1 && <Rehab01 />}
      {currentPageIndex === 2 && <Rehab03 />}
      {currentPageIndex === 3 && <Rehab04 />}
    </>
  );
}
