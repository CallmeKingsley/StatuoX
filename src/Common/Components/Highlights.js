import * as React from 'react';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AutoFixHighRoundedIcon from '@mui/icons-material/AutoFixHighRounded';
import ConstructionRoundedIcon from '@mui/icons-material/NotificationsActive';
import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';
import MarkEmailUnreadIcon from '@mui/icons-material/MarkEmailUnread';
import SupportAgentRoundedIcon from '@mui/icons-material/SupportAgentRounded';
import ThumbUpAltRoundedIcon from '@mui/icons-material/ThumbUpAltRounded';

const items = [
  {
    icon: <ConstructionRoundedIcon />,
    title: 'Text Message',
    description:
      'Receive instant SMS notifications when your selected cryptocurrencies hit your target. Stay updated in real time with every market move.',
  },
  {
    icon: <MarkEmailUnreadIcon />,
    title: 'Email',
    description:
      'Get detailed email alerts based on your personalized crypto tracking preferences — reliable, clear, and right to your inbox.',
  },
  {
    icon: <SupportAgentRoundedIcon />,
    title: 'Phone Call',
    description:
      'Prefer a voice alert? Our automated call service delivers real-time updates so you never miss important price changes.',
  }
];

export default function Highlights() {
  return (
    <Box
      id="highlights"
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
        color: 'white',
        bgcolor: 'grey.900',
      }}
    >
      <Container
        sx={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: { xs: 3, sm: 6 },
        }}
      >
        <Box
          sx={{
            width: { sm: '100%', md: '60%' },
            textAlign: { sm: 'left', md: 'center' },
          }}
        >
          <Typography component="h2" variant="h4" gutterBottom>
            Our Product Highlights
          </Typography>
          <Typography variant="body1" sx={{ color: 'grey.400' }}>
           Discover why our platform stands out: real-time performance, intuitive design, and unmatched reliability. Stay connected with smart alerts that fit your style.
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {items.map((item, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index}>
              <Stack
                direction="column"
                component={Card}
                spacing={1}
                useFlexGap
                sx={{
                  color: 'inherit',
                  p: 3,
                  height: '100%',
                  borderColor: 'hsla(220, 25%, 25%, 0.3)',
                  backgroundColor: 'grey.800',
                }}

                
              >
                <Box sx={{ opacity: '50%', color: '#CFB53B' }}>{item.icon}</Box>
                <div>
                  <Typography gutterBottom sx={{ fontWeight: 'medium' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'grey.400' }}>
                    {item.description}
                  </Typography>
                </div>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
