import * as React from 'react';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import { useColorScheme } from '@mui/material/styles';

const userTestimonials = [
  {
    avatar: <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />,
    name: 'Remy Sharp',
    occupation: 'Senior Engineer',
    testimonial:
      "Statuox is my secret weapon. I set RSI and volume alerts, and it notifies me before the market even reacts. The SMS alerts are incredibly fast — saved me from a 15% drop just last week!",
  },
  {
    avatar: <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />,
    name: 'Travis H',
    occupation: 'Day Trader',
    testimonial:
      "I’ve tried dozens of tools, but CAT’s whale tracking truly stands out. I spotted an ETH pump before it hit the charts — and my audience was thrilled.",
  },
  {
    avatar: <Avatar alt="Cindy B" src="/static/images/avatar/3.jpg" />,
    name: 'Cindy B',
    occupation: 'Day Trader',
    testimonial:
      'I don’t have time to watch TradingView all day. With the Statuox app, I get real-time price alerts on my phone and email — even while I’m working. Total peace of mind.',
  },
  {
    avatar: <Avatar alt="Linda R" src="/static/images/avatar/4.jpg" />,
    name: 'Linda R',
    occupation: 'Crypto Enthusiast, London',
    testimonial:
      "I mostly use it for basic price notifications and occasional technical alerts. It’s extremely easy to use, even if you’re not a professional trader.",
  },
  {
    avatar: <Avatar alt="Anuj P" src="/static/images/avatar/5.jpg" />,
    name: 'Anuj P.',
    occupation: 'Developer & Swing Trader',
    testimonial:
      "I’ve used similar products, but this one stands out. The features are innovative, and it’s clear the creators really understand what users need.",
  },
  {
    avatar: <Avatar alt="Chen L" src="/static/images/avatar/6.jpg" />,
    name: 'Chen L',
    occupation: 'Casual Investor, Singapore',
    testimonial:
      "This is the first app I truly trust for real-time alerts. No delays, no fluff. It’s built like a pro-level tool, but it’s incredibly intuitive.",
  },
];

const darkModeLogos = [
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/6560628e8573c43893fe0ace_Sydney-white.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/655f4d520d0517ae8e8ddf13_Bern-white.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/655f46794c159024c1af6d44_Montreal-white.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/61f12e891fa22f89efd7477a_TerraLight.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/6560a09d1f6337b1dfed14ab_colorado-white.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/655f5caa77bf7d69fb78792e_Ankara-white.svg',
];

const lightModeLogos = [
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/6560628889c3bdf1129952dc_Sydney-black.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/655f4d4d8b829a89976a419c_Bern-black.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/655f467502f091ccb929529d_Montreal-black.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/61f12e911fa22f2203d7514c_TerraDark.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/6560a0990f3717787fd49245_colorado-black.svg',
  'https://assets-global.website-files.com/61ed56ae9da9fd7e0ef0a967/655f5ca4e548b0deb1041c33_Ankara-black.svg',
];

const logoStyle = {
  width: '64px',
  opacity: 0.3,
};

export default function Testimonials() {
  const { mode, systemMode } = useColorScheme();

  let logos;
  if (mode === 'system') {
    if (systemMode === 'light') {
      logos = lightModeLogos;
    } else {
      logos = darkModeLogos;
    }
  } else if (mode === 'light') {
    logos = lightModeLogos;
  } else {
    logos = darkModeLogos;
  }

  return (
    <Container
      id="testimonials"
      sx={{
        pt: { xs: 4, sm: 12 },
        pb: { xs: 8, sm: 16 },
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
        <Typography
          component="h2"
          variant="h4"
          gutterBottom
          sx={{ color: 'text.primary' }}
        >
          What Our Customers Are Saying
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary' }}>
          Trusted by professionals and casual investors alike — see how our real-time alerts empower smarter, faster decisions in volatile markets.
        </Typography>
      </Box>
      <Grid container spacing={2}>
        {userTestimonials.map((testimonial, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={index} sx={{ display: 'flex' }}>
            <Card
              variant="outlined"
              sx={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                flexGrow: 1,
              }}
            >
              <CardContent>
                <Typography
                  variant="body1"
                  gutterBottom
                  sx={{ color: 'text.secondary' }}
                >
                  {testimonial.testimonial}
                </Typography>
              </CardContent>
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}
              >
                <CardHeader
                  avatar={testimonial.avatar}
                  title={testimonial.name}
                  subheader={testimonial.occupation}
                />
               
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
