'use client';
import * as React from 'react';
import CustomDataGrid from '../../../Common/Components/CustomDataGrid';
import Container from '@mui/material/Container';
import { rows, columns } from './sampleData/index';
import Selector from '../../../Common/Components/Selection'
import Options from '../../../Common/Components/Options'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import { alpha } from '@mui/material/styles';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';


export default class AlertObject extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
        alertID: 0,
        rows: []
    };
  }

  alertSelected(id){
    this.setState({ 
       alertID: id
    })
  }

 saveCreatedAlert(data) {
  const newRow = {
    id: Math.floor(Math.random() * 100) + 1,
    alertProduct: 'Premium Wireless Headphones',
    notificationType: 'In Stock',
    crypto: 8345,
    type: '$212,423',
    key: '$185.50',
    delete: '2d 15h',
    change: [120, 115, 125],
  };

  this.setState(prev => ({
    rows: [...prev.rows, newRow],
  }));
}

  render() {
    return (
       <Container  sx={{ py: { xs: 13, sm: 16 } }}>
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
                            <Stack gap={{ xs: 1, sm: 20 }} direction={{ xs: 'column', sm: 'row' }}>
                                <Options alertSelected ={(id) => this.alertSelected(id)} />
                                <Selector selectedAlertID = {this.state.alertID} saveCreatedAlert ={(data) => this.saveCreatedAlert(data)} />
                            </Stack>
                        </Grid>
                    </Grid>
                </Box>
            </Box>
        <Box sx={{ width: { sm: '100%', md: '100%'}, marginTop: '5%' }}>
            <CustomDataGrid rows={this.state.rows} columns={columns} />
        </Box>
     </Container>
    )
  }
}