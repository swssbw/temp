import { EmblaOptionsType } from 'embla-carousel';
import useEmblaCarousel from 'embla-carousel-react';
import React, { useEffect } from 'react';

import { Stack } from '@mui/material';

import { PrevButton, NextButton, usePrevNextButtons } from './EmblaArrowButtons';
import { SelectedSnapDisplay, useSelectedSnapDisplay } from './EmblaSelectedSnapDisplay';

import './index.css';

type PropType = {
  slides: React.JSX.Element[];
  options?: EmblaOptionsType;
  onSelect?: (index: number) => void; // 추가
};

const EmblaCarousel: React.FC<PropType> = (props) => {
  const { slides, options, onSelect } = props;
  const [emblaRef, emblaApi] = useEmblaCarousel(options);

  const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(emblaApi);
  const { selectedSnap, snapCount } = useSelectedSnapDisplay(emblaApi);

  useEffect(() => {
    if (!emblaApi || !onSelect) return;

    const handleSelect = () => {
      const selectedIndex = emblaApi.selectedScrollSnap();
      onSelect(selectedIndex);
    };

    emblaApi.on('select', handleSelect);
    handleSelect(); // 초기값 전달

    return () => {
      emblaApi.off('select', handleSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <Stack
      direction='row'
      alignItems='center'
      gap={1}
    >
      <PrevButton
        onClick={onPrevButtonClick}
        disabled={prevBtnDisabled}
      />
      <Stack>
        <section className='embla'>
          <div
            className='embla__viewport'
            ref={emblaRef}
          >
            <div className='embla__container'>
              {slides.map((slide, index) => (
                <div
                  className='embla__slide'
                  key={index}
                >
                  {/* {slide} */}
                  <div className='embla__slide__page'>{slide}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
        <div className='embla__controls'>
          <SelectedSnapDisplay
            selectedSnap={selectedSnap}
            snapCount={snapCount}
          />
        </div>
      </Stack>
      <NextButton
        onClick={onNextButtonClick}
        disabled={nextBtnDisabled}
      />
    </Stack>
  );
};

export default EmblaCarousel;
