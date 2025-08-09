'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

import {
  SentimentVeryDissatisfied,
  SentimentDissatisfied,
  SentimentNeutral,
  SentimentSatisfied,
  SentimentVerySatisfied,
} from '@mui/icons-material';
import {
  Stack,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  TextField,
  Button,
  Collapse,
  SelectChangeEvent,
} from '@mui/material';

import { useGlobalStore } from '@/hooks/globalStore';
import fetcher from '@/lib/fetcher';

const moods = [
  { value: 5, icon: <SentimentVerySatisfied fontSize='large' />, label: '아주 좋음', src: '/emoji1.png' },
  { value: 4, icon: <SentimentSatisfied fontSize='large' />, label: '조금 좋음', src: '/emoji2.png' },
  { value: 3, icon: <SentimentNeutral fontSize='large' />, label: '보통', src: '/emoji3.png' },
  { value: 2, icon: <SentimentDissatisfied fontSize='large' />, label: '조금 나쁨', src: '/emoji4.png' },
  { value: 1, icon: <SentimentVeryDissatisfied fontSize='large' />, label: '아주 나쁨', src: '/emoji5.png' },
];

type Patient = {
  patient_id: number;
  name: string;
  birth_date: string;
  gender: string;
};

export default function Home() {
  const router = useRouter();

  const [patientsList, setPatientsList] = useState<Patient[]>([]);
  const patient = useGlobalStore((s) => s.patient);

  const [moodScore, setMoodScore] = useState<number>(3);
  const [moodString, setMoodString] = useState<string>('');

  const handleTargetChange = (event: SelectChangeEvent) => {
    const patient = patientsList.find((p) => p.name === event.target.value);
    if (!patient?.patient_id) return;

    useGlobalStore.setState({
      patient: { name: event.target.value, id: patient.patient_id },
    });
  };

  const handleStartClick = async () => {
    const result = await fetcher.post('/mood/score', {
      patient_id: patient.id,
      score: moodScore,
      notes: moodString,
    });

    console.log(result);

    if (result.status !== 200) {
      alert('실패');
    }

    router.push('/diagnosis?type=adas&q=0');
  };

  const getPatientsList = async () => {
    // TODO: 오늘 예약한 환자 목록만 나오도록 endpoint 교체 필요
    const response = await fetcher.get<Patient[]>('/patients');
    // const response = await fetcher.post<Patient[]>('/appointments', {
    //   counselor_id: 0,
    //   date: '2025-08-03',
    // });
    setPatientsList(response.data);
  };

  useEffect(() => {
    getPatientsList();
  }, []);

  return (
    <Stack
      alignItems='center'
      justifyContent='center'
    >
      <Stack
        sx={{ width: 600 }}
        gap={5}
      >
        <Stack gap={2}>
          <Typography
            variant='h6'
            fontFamily='TmoneyRoundWindRegular'
          >
            오늘 만날 어르신은?
          </Typography>
          <FormControl fullWidth>
            <InputLabel id='target-select-label'>대상자 선택</InputLabel>
            <Select
              labelId='target-select-label'
              id='target-select'
              value={patient?.name ?? ''}
              label='대상자 선택'
              onChange={handleTargetChange}
            >
              {patientsList.map((p) => (
                <MenuItem
                  key={p.patient_id}
                  value={p.name}
                >
                  {p.name} ({p.gender}, {p.birth_date})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Stack>

        <Collapse in={!!patient?.name}>
          <Stack gap={5}>
            <Stack gap={2}>
              <Typography
                variant='h6'
                fontFamily='TmoneyRoundWindRegular'
              >
                {patient?.name}님의 기분 췍!
              </Typography>
              <Stack
                direction='row'
                spacing={4}
                justifyContent='center'
                sx={{ pt: 1 }}
              >
                {moods.map((mood) => (
                  <Stack
                    key={mood.value}
                    alignItems='center'
                    spacing={0.5}
                    onClick={() => setMoodScore(mood.value)}
                    sx={{ cursor: 'pointer', color: moodScore === mood.value ? 'primary.main' : 'text.secondary' }}
                  >
                    <Image
                      src={mood.src}
                      width={55}
                      height={55}
                      alt={mood.label}
                    />
                    <Typography sx={{ fontWeight: moodScore === mood.value ? 'bold' : 'normal' }}>
                      {mood.label}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <TextField
                placeholder='오늘 하루 어떠셨나요?'
                multiline
                rows={2}
                fullWidth
                value={moodString}
                onChange={(e) => setMoodString(e.target.value)}
              />
            </Stack>

            <Button
              onClick={handleStartClick}
              variant='contained'
              size='large'
              fullWidth
              sx={{ mt: 2 }}
            >
              진행
            </Button>
          </Stack>
        </Collapse>
      </Stack>
    </Stack>
  );
}
