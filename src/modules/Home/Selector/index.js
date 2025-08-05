import * as React from 'react';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Selector from '../../../Common/Components/Selection'
import Options from '../../../Common/Components/Options'
import Box from '@mui/material/Box';
import { alpha } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';

export default function DashboardContent() {
  return (
    <Container sx={{ py: { xs: 8, sm: 16 } }}>
       <Divider/>
        <Box
            component="main"
            sx={(theme) => ({
            flexGrow: 1,
            backgroundColor: theme.vars
                ? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
                : alpha(theme.palette.background.default, 1),
            overflow: 'auto',
            })}>
            <Box sx={{ width: '100%', maxWidth: { sm: '100%', md: '1700px' } }}> 
                <Grid container spacing={2} columns={2}>
                    <Grid size={{ xs: 12, lg: 6 }}>
                        <Stack gap={1} direction={{ xs: 'column', sm: 'row' }}>
                            <Options />
                            <Selector />
                        </Stack>
                    </Grid>
                </Grid>
            </Box>
        </Box>
        <Divider/>
    </Container>
  );
}