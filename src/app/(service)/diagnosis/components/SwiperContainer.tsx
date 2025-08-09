import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/pagination';
import { PropsWithChildren, useRef } from 'react';
import type { Swiper as SwiperType } from 'swiper';
import { EffectCards, Navigation, Pagination } from 'swiper/modules';
import { Swiper } from 'swiper/react';

import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { IconButton, Stack } from '@mui/material';

// Children으로 SwiperSlide, 컨테이너 가로 세로 길이만 전달
export default function CardSwiperContainer({ children }: PropsWithChildren) {
  const swiperRef = useRef<SwiperType>(null);

  return (
    <Stack alignItems='center'>
      <Stack
        direction='row'
        alignItems='center'
        width='800px'
        height='550px'
      >
        <IconButton
          className='custom_prev'
          size='large'
          sx={{ bgcolor: 'white', border: '1px solid', borderColor: 'divider', boxShadow: 1 }}
        >
          <ChevronLeftIcon />
        </IconButton>

        <Swiper
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          pagination={{
            el: '.custom_pagination',
            type: 'fraction',
          }}
          effect='cards'
          modules={[Navigation, EffectCards, Pagination]}
          navigation={{
            nextEl: '.custom_next',
            prevEl: '.custom_prev',
          }}
          className='card-slide'
          touchStartPreventDefault={false}
          style={{ touchAction: 'manipulation' }}
          preventClicks={false}
          preventClicksPropagation={false}
        >
          {children}
        </Swiper>

        <IconButton
          className='custom_next'
          size='large'
          sx={{ bgcolor: 'white', border: '1px solid', borderColor: 'divider', boxShadow: 1 }}
        >
          <ChevronRightIcon />
        </IconButton>
      </Stack>
      <div
        className='custom_pagination'
        style={{ textAlign: 'center', fontSize: '0.875rem', marginBottom: '4px', zIndex: 101 }}
      />
    </Stack>
  );
}
