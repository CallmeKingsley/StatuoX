import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import AppTheme from '../../Common/Theme/AppTheme';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import AppAppBar from '../../Common/Components/AppAppBar';
import Table from './Table'
import Selector from './Selector'
import Footer from '../../Common/Components/Footer'


export default function Homepage(props) {
  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <AppAppBar navLocation = {'home'}  />
       <Table/>
       <Footer showSubscription ={true}/>
    </AppTheme>
  );
}
