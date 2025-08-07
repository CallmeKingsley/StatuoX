import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Autocomplete,
  Alert,
} from '@mui/material';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const methodOptions = ['Email', 'SMS', 'Push'];
const coinOptions = ['BTC', 'ETH', 'SOL'];
const directionOptions = ['above', 'below'];
const currencyOptions = ['USD', 'EUR', 'GBP'];
const exchangeOptions = ['Coinbase', 'Binance', 'Kraken'];

export default function PriceAlertForm(props) {
  console.log('PriceAlertForm', props.selectedAlertID)
  const [method, setMethod] = useState('Email');
  const [coin, setCoin] = useState('BTC');
  const [direction, setDirection] = useState('above');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [exchange, setExchange] = useState('Coinbase');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!method || !coin || !direction || !price || !currency || !exchange) {
      setError('Please fill in all fields to set an alert.');
      return;
    }else{
      props.saveCreatedAlert({
        method,
        coin,
        direction,
        price,
        currency,
        exchange
      })
    }
    setError('');
    alert('Alert set successfully!');
  };

  if(props.selectedAlertID == 0){
    return (
      <Box sx={{ p: 4, borderRadius: 2, maxWidth: 700, mx: 'auto', }}>
        <Typography variant="h5" color="#ff5e91" gutterBottom>
          <TrendingUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Price Alert
        </Typography>
        <Typography variant="body1" mb={3}>
          Get notified when a coin goes above or below a price target.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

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

        <Button
          variant="outlined"
          color="inherit"
          sx={{background: 'black', color: '#fff', fontWeight: 'bold' }}
          onClick={handleSubmit}
        >
          SET ALERT
        </Button>
      </Box>
    );
  }

  if(props.selectedAlertID == 1){
    return (
      <Box sx={{ p: 4, borderRadius: 2, maxWidth: 700, mx: 'auto', }}>
        <Typography variant="h5" color="#ff5e91" gutterBottom>
          <TrendingUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Percent Alert
        </Typography>
        <Typography variant="body1" mb={3}>
          Get notified when a coin goes above or below a Percent target.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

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
          <Typography>the percent of</Typography>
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

        <Button
          variant="outlined"
          color="inherit"
          sx={{background: 'black', color: '#fff', fontWeight: 'bold' }}
          onClick={handleSubmit}
        >
          SET ALERT
        </Button>
      </Box>
    );
  }

  if(props.selectedAlertID == 2){
    return (
      <Box sx={{ p: 4, borderRadius: 2, maxWidth: 700, mx: 'auto', }}>
        <Typography variant="h5" color="#ff5e91" gutterBottom>
          <TrendingUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Periodic Alert
        </Typography>
        <Typography variant="body1" mb={3}>
          Get notified when a coin goes above or below a periodic target.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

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
          <Typography>the target of</Typography>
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

        <Button
          variant="outlined"
          color="inherit"
          sx={{background: 'black', color: '#fff', fontWeight: 'bold' }}
          onClick={handleSubmit}
        >
          SET ALERT
        </Button>
      </Box>
    );
  }

  if(props.selectedAlertID == 3){
    return (
      <Box sx={{ p: 4, borderRadius: 2, maxWidth: 700, mx: 'auto', }}>
        <Typography variant="h5" color="#ff5e91" gutterBottom>
          <TrendingUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Volume Change
        </Typography>
        <Typography variant="body1" mb={3}>
          Get notified when a coin goes above or below a Volume target.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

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
          <Typography>the Volume of</Typography>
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

        <Button
          variant="outlined"
          color="inherit"
          sx={{background: 'black', color: '#fff', fontWeight: 'bold' }}
          onClick={handleSubmit}
        >
          SET ALERT
        </Button>
      </Box>
    );
  }

  if(props.selectedAlertID == 4){
    return (
      <Box sx={{ p: 4, borderRadius: 2, maxWidth: 700, mx: 'auto', }}>
        <Typography variant="h5" color="#ff5e91" gutterBottom>
          <TrendingUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Market Cap Alert
        </Typography>
        <Typography variant="body1" mb={3}>
          Get notified when a coin goes above or below a Market Cap target.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

        <Box display="flex" alignItems="center" gap={1} flexWrap="wrap" mb={2}>
          <Typography>Send me an</Typography>
          <Autocomplete
            size="small"
             disablePortal
            options={methodOptions}
            value={method}
            onChange={(e, newValue) => setMethod(newValue)}
            renderInput={(params) => <TextField {...params}  />}
            sx={{ minWidth: 250 }}
          />
          <Typography>as soon as</Typography>
          <Autocomplete
            size="small"
            options={coinOptions}
            value={coin}
            onChange={(e, newValue) => setCoin(newValue)}
            renderInput={(params) => <TextField {...params}  />}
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
            renderInput={(params) => <TextField {...params}  />}
            sx={{ minWidth: 280 }}
          />
          <Typography>on</Typography>
          <Autocomplete
            size="small"
            options={exchangeOptions}
            value={exchange}
            onChange={(e, newValue) => setExchange(newValue)}
            renderInput={(params) => <TextField {...params}  />}
            sx={{ minWidth: 280 }}
          />
        </Box>

        <Typography variant="body2" mb={2}>
          ⚡ The price of <strong>{coin}</strong> is currently <span style={{ color: '#00ff99' }}>114,112.55 {currency}</span>.
        </Typography>

        <Button
          variant="outlined"
          color="inherit"
          sx={{background: 'black', color: '#fff', fontWeight: 'bold' }}
          onClick={handleSubmit}
        >
          SET ALERT
        </Button>
      </Box>
    );
  }

  if(props.selectedAlertID == 5){
    return (
      <Box sx={{ p: 4, borderRadius: 2, maxWidth: 700, mx: 'auto', }}>
        <Typography variant="h5" color="#ff5e91" gutterBottom>
          <TrendingUpIcon sx={{ verticalAlign: 'middle', mr: 1 }} /> Price Alert
        </Typography>
        <Typography variant="body1" mb={3}>
          Get notified when a coin goes above or below a price target.
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
        )}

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

        <Button
          variant="outlined"
          color="inherit"
          sx={{background: 'black', color: '#fff', fontWeight: 'bold' }}
          onClick={handleSubmit}
        >
          SET ALERT
        </Button>
      </Box>
    );
  }
}