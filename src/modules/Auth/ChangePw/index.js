import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import AppTheme from '../../../Common/Theme/AppTheme';
import AppAppBar from '../../../Common/Components/AppAppBar';


export default function ChangePasswordPage(props) {
  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <AppAppBar navLocation = {'welcome'} />
    </AppTheme>
  );
}
