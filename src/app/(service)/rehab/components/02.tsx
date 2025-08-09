'use client';

import { motion } from 'framer-motion';
import React, { useRef, useState } from 'react';

import { Box, Stack } from '@mui/material';

type Marker = {
  id: string;
  x: number; // 비율 값 (0~1)
  y: number; // 비율 값 (0~1)
};

export default function Rehab02() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [markers, setMarkers] = useState<Marker[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    console.log('비율 좌표:', x, y);

    // 클릭한 위치에 마커 추가
    setMarkers((prev) => [...prev, { id: Date.now().toString(), x, y }]);
  };

  const handleMarkerClick = (id: string) => {
    setMarkers((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <Stack
      gap={3}
      alignItems='center'
    >
      <Box
        ref={containerRef}
        onClick={handleClick}
        sx={{
          position: 'relative',
          width: '900px',
          aspectRatio: '1654/2339',
          backgroundImage: "url('/rehab/rehab02.png')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {markers.map((marker: Marker) => (
          <motion.div
            key={marker.id}
            onClick={(e) => {
              e.stopPropagation(); // 부모 클릭 이벤트 방지
              handleMarkerClick(marker.id);
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{
              position: 'absolute',
              width: 120,
              height: 120,
              borderRadius: '50%',
              border: '10px solid red',
              zIndex: 10,
              left: marker.x - 120 / 2,
              top: marker.y - 120 / 2,
            }}
          />
        ))}
      </Box>
    </Stack>
  );
}
