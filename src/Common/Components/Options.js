import React, { useState } from 'react';
import {
  Paper,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  Typography,
  Box,
  FormControlLabel,
} from '@mui/material';

const items = [
  'Price Change',
  'Percent Change',
  'Periodic Change',
  'Volume Change',
  'Market Cap Charge',
  'Custom Threehold Change'];

const ProductTree = () => {
  const [selectedIndex, setSelectedIndex] = useState(0); // default: selection 6

  const handleToggle = (index) => {
    setSelectedIndex(index);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: '16px',
        padding: 2,
        minWidth: 250,
      }}
    >
      <Typography
        variant="h6"
        gutterBottom
        sx={{ fontWeight: 600, color: '#F06292' }}
      >
        {`🔔  Alert`}
      </Typography>

      <List>
        {items.map((label, index) => (
          <ListItem
            key={label}
            disablePadding
            sx={{
              borderRadius: 1,
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
              },
              mb: 0.5,
              px: 1,
            }}
            onClick={() => handleToggle(index)}
          >
            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedIndex === index}
                  onChange={() => handleToggle(index)}
                  sx={{
                    color: '#2196f3',
                    '&.Mui-checked': {
                      color: '#2196f3',
                    },
                  }}
                />
              }
              label={<Typography sx={{ }}>{label}</Typography>}
              sx={{ width: '100%', m: 0 }}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default ProductTree;