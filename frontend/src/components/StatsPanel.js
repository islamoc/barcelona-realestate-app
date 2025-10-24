import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import {
  Home as HomeIcon,
  AccountBalance as BankIcon,
  TrendingUp as TrendingUpIcon,
  NewReleases as NewIcon
} from '@mui/icons-material';

const StatCard = ({ title, value, subtitle, icon: Icon, color }) => (
  <Paper
    elevation={2}
    sx={{
      p: 2,
      display: 'flex',
      alignItems: 'center',
      borderLeft: `4px solid ${color}`
    }}
  >
    <Box sx={{ flexGrow: 1 }}>
      <Typography variant="body2" color="text.secondary" gutterBottom>
        {title}
      </Typography>
      <Typography variant="h4" sx={{ fontWeight: 600, color }}>
        {value}
      </Typography>
      {subtitle && (
        <Typography variant="caption" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Box>
    <Icon sx={{ fontSize: 48, color, opacity: 0.3 }} />
  </Paper>
);

const StatsPanel = ({ stats }) => {
  const formatPrice = (price) => {
    if (price >= 1000000) {
      return `€${(price / 1000000).toFixed(1)}M`;
    }
    return `€${(price / 1000).toFixed(0)}K`;
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard
          title="Total Properties"
          value={stats.totalProperties.toLocaleString()}
          icon={HomeIcon}
          color="#1976d2"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard
          title="Bank Owned"
          value={`${stats.bankOwnedPercentage}%`}
          subtitle={`${stats.bankOwnedCount} properties`}
          icon={BankIcon}
          color="#f57c00"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard
          title="Average Price"
          value={formatPrice(stats.averagePrice)}
          icon={TrendingUpIcon}
          color="#388e3c"
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3}>
        <StatCard
          title="New Listings"
          value={stats.newListingsLast7Days}
          subtitle="Last 7 days"
          icon={NewIcon}
          color="#d32f2f"
        />
      </Grid>
    </Grid>
  );
};

export default StatsPanel;
