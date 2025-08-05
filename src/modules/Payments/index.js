import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import AppTheme from '../../Common/Theme/AppTheme';
import AppAppBar from '../../Common/Components/AppAppBar';
import Payment from '../../Common/Components/Pricing'

export default function ForgetPasswordpage(props) {
  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <AppAppBar navLocation = {'home'} />
      <Payment/>
    </AppTheme>
  );
}