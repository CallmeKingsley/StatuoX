import * as React from 'react';
import { styled, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import ColorModeIconDropdown from '../Theme/ColorModeIconDropdown';
import Sitemark from './SitemarkIcon';
import { useNavigate, redirect, Link } from 'react-router-dom';

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  backdropFilter: 'blur(24px)',
  border: '1px solid',
  borderColor: (theme.vars || theme).palette.divider,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
    : alpha(theme.palette.background.default, 0.4),
  boxShadow: (theme.vars || theme).shadows[1],
  padding: '8px 12px',
}));

export default function AppAppBar({ scrollY, activeSection, scrollToSection, navLocation }) {
  console.log('navLocation', navLocation)
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const navigate = useNavigate();


  const NavigateTo = (path) => {
    console.log('i go there')
    navigate(`/${path}`);
  };

  // Helper function to check if the button is active
  const isActive = (section) => activeSection === section;

  if(navLocation == 'signUp'){
    return (
      <AppBar
        position="fixed"
        enableColorOnDark
        sx={{
          boxShadow: 0,
          bgcolor: 'transparent', // Change background color based on scroll
          backgroundImage: 'none',
          mt: 'calc(var(--template-frame-height, 0px) + 28px)',
          transition: 'background-color 0.3s ease', // Smooth transition for background color
        }}
      >
        <Container maxWidth="lg">
          <StyledToolbar variant="dense" disableGutters>
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
              <Link to='/' variant='button'>
                <Sitemark />
              </Link>
            </Box>
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                gap: 1,
                alignItems: 'center',
              }}
            >
              <Button onClick={() => NavigateTo('login')} color="primary" variant="contained" size="small">
                Sign in
              </Button>
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
              <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="top"
                open={open}
                onClose={toggleDrawer(false)}
                PaperProps={{
                  sx: {
                    top: 'var(--template-frame-height, 0px)',
                  },
                }}
              >
                <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <IconButton onClick={toggleDrawer(false)}>
                      <CloseRoundedIcon />
                    </IconButton>
                  </Box>
                  <Divider sx={{ my: 3 }} />
                  <MenuItem>
                    <Button onClick={() => NavigateTo('login')} color="primary" variant="outlined" fullWidth>
                      Sign in
                    </Button>
                  </MenuItem>
                </Box>
              </Drawer>
            </Box>
          </StyledToolbar>
        </Container>
      </AppBar>
    );
  }

  if(navLocation == 'logIn'){
    return (
      <AppBar
        position="fixed"
        enableColorOnDark
        sx={{
          boxShadow: 0,
          bgcolor: 'transparent', // Change background color based on scroll
          backgroundImage: 'none',
          mt: 'calc(var(--template-frame-height, 0px) + 28px)',
          transition: 'background-color 0.3s ease', // Smooth transition for background color
        }}
      >
        <Container maxWidth="lg">
          <StyledToolbar variant="dense" disableGutters>
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
              <Link to='/' variant='button'>
                <Sitemark />
              </Link>
            </Box>
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                gap: 1,
                alignItems: 'center',
              }}
            >
            
              <Button onClick={() => NavigateTo('signup')} color="primary" variant="contained" size="small">
                Sign up
              </Button>
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
              <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="top"
                open={open}
                onClose={toggleDrawer(false)}
                PaperProps={{
                  sx: {
                    top: 'var(--template-frame-height, 0px)',
                  },
                }}
              >
                <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <IconButton onClick={toggleDrawer(false)}>
                      <CloseRoundedIcon />
                    </IconButton>
                  </Box>

                  <Divider sx={{ my: 3 }} />
                  <MenuItem>
                    <Button onClick={() => NavigateTo('signup')} color="primary" variant="contained" fullWidth>
                      Sign up
                    </Button>
                  </MenuItem>
                </Box>
              </Drawer>
            </Box>
          </StyledToolbar>
        </Container>
      </AppBar>
    );
  }

  if(navLocation == 'home'){
    return (
      <AppBar
        position="fixed"
        enableColorOnDark
        sx={{
          boxShadow: 0,
          bgcolor: 'transparent', // Change background color based on scroll
          backgroundImage: 'none',
          mt: 'calc(var(--template-frame-height, 0px) + 28px)',
          transition: 'background-color 0.3s ease', // Smooth transition for background color
        }}
      >
        <Container maxWidth="lg">
          <StyledToolbar variant="dense" disableGutters>
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
              <Link variant='button'>
                <Sitemark />
              </Link>
            </Box>
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                gap: 1,
                alignItems: 'center',
              }}
            >
              <Button onClick={() => NavigateTo('')} color="primary" variant="contained" size="small">
                Log out
              </Button>
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
              <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="top"
                open={open}
                onClose={toggleDrawer(false)}
                PaperProps={{
                  sx: {
                    top: 'var(--template-frame-height, 0px)',
                  },
                }}
              >
                <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <IconButton onClick={toggleDrawer(false)}>
                      <CloseRoundedIcon />
                    </IconButton>
                  </Box>
                  <MenuItem>
                    <Button onClick={() => NavigateTo('')} color="primary" variant="contained" fullWidth>
                      Log out
                    </Button>
                  </MenuItem>
                </Box>
              </Drawer>
            </Box>
          </StyledToolbar>
        </Container>
      </AppBar>
    );
  }

  if(navLocation == 'adjustable'){
    return (
      <AppBar
        position="fixed"
        enableColorOnDark
        sx={{
          boxShadow: 0,
          bgcolor: 'transparent', // Change background color based on scroll
          backgroundImage: 'none',
          mt: 'calc(var(--template-frame-height, 0px) + 28px)',
          transition: 'background-color 0.3s ease', // Smooth transition for background color
        }}
      >
        <Container maxWidth="lg">
          <StyledToolbar variant="dense" disableGutters>
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
              <Link variant='button'>
                <Sitemark />
              </Link>
            </Box>
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                gap: 1,
                alignItems: 'center',
              }}
            >
              <Button onClick={() => NavigateTo('')} color="primary" variant="contained" size="small">
                Home
              </Button>
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
              <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="top"
                open={open}
                onClose={toggleDrawer(false)}
                PaperProps={{
                  sx: {
                    top: 'var(--template-frame-height, 0px)',
                  },
                }}
              >
                <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <IconButton onClick={toggleDrawer(false)}>
                      <CloseRoundedIcon />
                    </IconButton>
                  </Box>
                  <MenuItem>
                    <Button onClick={() => NavigateTo('')} color="primary" variant="contained" fullWidth>
                      Home
                    </Button>
                  </MenuItem>
                </Box>
              </Drawer>
            </Box>
          </StyledToolbar>
        </Container>
      </AppBar>
    );
  }
  
  if(navLocation == 'welcome'){
    return (
      <AppBar
        position="fixed"
        enableColorOnDark
        sx={{
          boxShadow: 0,
          bgcolor: 'transparent', // Change background color based on scroll
          backgroundImage: 'none',
          mt: 'calc(var(--template-frame-height, 0px) + 28px)',
          transition: 'background-color 0.3s ease', // Smooth transition for background color
        }}
      >
        <Container maxWidth="lg">
          <StyledToolbar variant="dense" disableGutters>
            <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
              <Link to='/' variant='button'>
                <Sitemark />
              </Link>
              <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
                <Button
                  onClick={() =>  scrollToSection('highlights')}
                  variant={isActive('highlights') ? 'contained' : 'text'} // Highlight active button
                  color="info"
                  size="small"
                >
                  Highlights
                </Button>
                <Button
                  onClick={() => scrollToSection('testimonials')}
                  variant={isActive('testimonials') ? 'contained' : 'text'} // Highlight active button
                  color="info"
                  size="small"
                >
                  Testimonials
                </Button>
                <Button
                  onClick={() => scrollToSection('faq')}
                  variant={isActive('faq') ? 'contained' : 'text'} // Highlight active button
                  color="info"
                  size="small"
                  sx={{ minWidth: 0 }}
                >
                  FAQ
                </Button>
              </Box>
            </Box>
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                gap: 1,
                alignItems: 'center',
              }}
            >
              <Button onClick={() => NavigateTo('login')} color="primary" variant="text" size="small">
               Sign in
              </Button>
              <Button onClick={() => NavigateTo('signup')} color="primary" variant="contained" size="small">
              Sign up
              </Button>
            </Box>
            <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
              <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
              <Drawer
                anchor="top"
                open={open}
                onClose={toggleDrawer(false)}
                PaperProps={{
                  sx: {
                    top: 'var(--template-frame-height, 0px)',
                  },
                }}
              >
                <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <IconButton onClick={toggleDrawer(false)}>
                      <CloseRoundedIcon />
                    </IconButton>
                  </Box>
                  <MenuItem onClick={() =>{ 
                    setOpen(false)
                    scrollToSection('highlights')}}>Highlights</MenuItem>
                  <MenuItem onClick={() => {
                    setOpen(false)
                    scrollToSection('testimonials')}}>Testimonials</MenuItem>
                  <MenuItem onClick={() => {
                    setOpen(false)
                    scrollToSection('faq')}}>FAQ</MenuItem>
                  <Divider sx={{ my: 3 }} />
                  <MenuItem>
                    <Button onClick={() => NavigateTo('signup')} color="primary" variant="contained" fullWidth>
                     Sign up
                    </Button>
                  </MenuItem>
                  <MenuItem>
                    <Button onClick={() => NavigateTo('login')} color="primary" variant="outlined" fullWidth>
                      Sign in
                    </Button>
                  </MenuItem>
                </Box>
              </Drawer>
            </Box>
          </StyledToolbar>
        </Container>
      </AppBar>
    );
  }
}
