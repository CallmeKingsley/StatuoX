import React, { useState } from 'react';
import {
  Box,
  Button,
  MenuItem,
  Select,
  TextField,
  Typography,
  FormControl,
  InputLabel,
  Autocomplete,
} from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CurrencyBitcoinIcon from '@mui/icons-material/CurrencyBitcoin';

const methodOptions = ['Email', 'SMS', 'Push'];
const coinOptions = ['BTC', 'ETH', 'SOL'];
const directionOptions = ['above', 'below'];
const currencyOptions = ['USD', 'EUR', 'GBP'];
const exchangeOptions = ['Coinbase', 'Binance', 'Kraken'];

export default function PriceAlertForm() {
  const [method, setMethod] = useState('Email');
  const [coin, setCoin] = useState('BTC');
  const [direction, setDirection] = useState('above');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [exchange, setExchange] = useState('Coinbase');

  return (
    <Box sx={{ p: 4, bgcolor: '#1e1e2f', borderRadius: 2, maxWidth: 700, mx: 'auto', color: '#fff' }}>
      <Typography variant="h5" color="#ff5e91" gutterBottom>
        <TrendingUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Price Alert
      </Typography>
      <Typography variant="body1" mb={3}>
        Get notified when a coin goes above or below a price target.
      </Typography>

      <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={2}>
        <Typography>Send me an</Typography>
        <Autocomplete
          size="small"
          options={methodOptions}
          value={method}
          onChange={(e, newValue) => setMethod(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 250 }}
        />
        <Typography>as soon as</Typography>
        <Autocomplete
          size="small"
          options={coinOptions}
          value={coin}
          onChange={(e, newValue) => setCoin(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 240 }}
        />
      </Box>

      <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={2}>
        <Autocomplete
          size="small"
          options={directionOptions}
          value={direction}
          onChange={(e, newValue) => setDirection(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 240 }}
        />
        <Typography>the price of</Typography>
        <TextField
          size="small"
          placeholder="0.00"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          inputProps={{ style: { color: '#0f0' } }}
        />
      </Box>

      <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={3}>
        <Autocomplete
          size="small"
          options={currencyOptions}
          value={currency}
          onChange={(e, newValue) => setCurrency(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 280 }}
        />
        <Typography>on</Typography>
        <Autocomplete
          size="small"
          options={exchangeOptions}
          value={exchange}
          onChange={(e, newValue) => setExchange(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 280 }}
        />
      </Box>

      <Typography variant="body2" mb={2}>
        ⚡ The price of <strong>{coin}</strong> is currently <span style={{ color: '#00ff99' }}>114,112.55 {currency}</span>.
      </Typography>

      <Button variant="outlined" color="inherit" sx={{ borderColor: '#fff', color: '#fff' }}>
        SET ALERT
      </Button>
    </Box>
  );
}