import { Typography } from '@mui/material';

export default function SectionTitle({ data }: { data: { cognitive_id: number; cognitive_name: string } }) {
  return (
    <Typography variant='h5'>
      {data.cognitive_id}. {data.cognitive_name}
    </Typography>
  );
}

export function SectionSubTitle({ title }: { title: string }) {
  return <Typography variant='h6'>{title}</Typography>;
}
