import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Autocomplete,
  Alert,
  Grid,
  InputLabel,
  FormControl,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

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
  const [error, setError] = useState('');

  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [ccError, setCcError] = useState('');

  const handleSubmit = () => {
    if (!method || !coin || !direction || !price || !currency || !exchange) {
      setError('Please fill in all fields to set an alert.');
      return;
    }
    if (!cardName || !cardNumber || !expiryDate || !cvv) {
      setCcError('Please complete all credit card fields.');
      return;
    }
    setError('');
    setCcError('');
    alert('Alert and payment info submitted successfully!');
  };

  return (
    <Box sx={{ p: 4, bgcolor: '#1e1e2f', borderRadius: 2, maxWidth: 600, mx: 'auto', color: '#fff' }}>
      <Typography variant="h5" color="#ff5e91" gutterBottom>
        <TrendingUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Price Alert
      </Typography>
      <Typography variant="body1" mb={3}>
        Get notified when a coin goes above or below a price target.
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {ccError && <Alert severity="error" sx={{ mb: 2 }}>{ccError}</Alert>}

      <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={2}>
        <Typography>Send me an</Typography>
        <Autocomplete
          size="small"
          options={methodOptions}
          value={method}
          onChange={(e, newValue) => setMethod(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 120 }}
        />
        <Typography>as soon as</Typography>
        <Autocomplete
          size="small"
          options={coinOptions}
          value={coin}
          onChange={(e, newValue) => setCoin(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 100 }}
        />
      </Box>

      <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={2}>
        <Autocomplete
          size="small"
          options={directionOptions}
          value={direction}
          onChange={(e, newValue) => setDirection(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 100 }}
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
          sx={{ minWidth: 160 }}
        />
        <Typography>on</Typography>
        <Autocomplete
          size="small"
          options={exchangeOptions}
          value={exchange}
          onChange={(e, newValue) => setExchange(newValue)}
          renderInput={(params) => <TextField {...params} variant="outlined" />}
          sx={{ minWidth: 120 }}
        />
      </Box>

      <Typography variant="body2" mb={3}>
        ⚡ The price of <strong>{coin}</strong> is currently <span style={{ color: '#00ff99' }}>114,112.55 {currency}</span>.
      </Typography>

      <Typography variant="h6" mt={4} mb={2}>Payment Info</Typography>

      <Grid container spacing={2} mb={3}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Cardholder Name"
            variant="outlined"
            value={cardName}
            onChange={(e) => setCardName(e.target.value)}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Card Number"
            variant="outlined"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            inputProps={{ maxLength: 19 }}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="Expiry Date (MM/YY)"
            variant="outlined"
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            fullWidth
            label="CVV"
            variant="outlined"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            inputProps={{ maxLength: 4 }}
          />
        </Grid>
      </Grid>

      <Button
        variant="outlined"
        color="inherit"
        sx={{ borderColor: '#fff', color: '#fff' }}
        onClick={handleSubmit}
      >
        SET ALERT
      </Button>
    </Box>
  );
}