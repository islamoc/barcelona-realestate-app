import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Grid,
  Box,
  ThemeProvider,
  createTheme,
  CssBaseline
} from '@mui/material';
import PropertyList from './components/PropertyList';
import FilterPanel from './components/FilterPanel';
import StatsPanel from './components/StatsPanel';
import { getProperties, getStats } from './services/api';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
  },
});

function App() {
  const [properties, setProperties] = useState([]);
  const [stats, setStats] = useState(null);
  const [filters, setFilters] = useState({
    propertyType: '',
    minPrice: 0,
    maxPrice: 2000000,
    bedrooms: '',
    bathrooms: '',
    minSqm: 30,
    maxSqm: 300,
    neighborhood: '',
    source: '',
    isBankOwned: false,
    isGovernmentOwned: false,
    daysOnMarket: '',
    sortBy: '-listingInfo.listingDate'
  });
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchProperties();
    fetchStats();
  }, [filters, page]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const response = await getProperties({ ...filters, page });
      setProperties(response.properties);
      setTotalPages(response.pagination.pages);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const statsData = await getStats();
      setStats(statsData);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
    setPage(1);
  };

  const handleClearFilters = () => {
    setFilters({
      propertyType: '',
      minPrice: 0,
      maxPrice: 2000000,
      bedrooms: '',
      bathrooms: '',
      minSqm: 30,
      maxSqm: 300,
      neighborhood: '',
      source: '',
      isBankOwned: false,
      isGovernmentOwned: false,
      daysOnMarket: '',
      sortBy: '-listingInfo.listingDate'
    });
    setPage(1);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static" elevation={2}>
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 600 }}>
              🏢 Barcelona Real Estate Finder
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Idealista • Fotocasa • Habitaclia
            </Typography>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
          {stats && <StatsPanel stats={stats} />}

          <Grid container spacing={3} sx={{ mt: 2 }}>
            <Grid item xs={12} md={3}>
              <FilterPanel
                filters={filters}
                onFilterChange={handleFilterChange}
                onClearFilters={handleClearFilters}
              />
            </Grid>

            <Grid item xs={12} md={9}>
              <PropertyList
                properties={properties}
                loading={loading}
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </Grid>
          </Grid>
        </Container>

        <Box
          component="footer"
          sx={{
            py: 3,
            px: 2,
            mt: 'auto',
            backgroundColor: '#f5f7fa',
            borderTop: '1px solid #e0e0e0'
          }}
        >
          <Container maxWidth="xl">
            <Typography variant="body2" color="text.secondary" align="center">
              © 2025 Barcelona Real Estate Finder • Data from Idealista, Fotocasa & Habitaclia
            </Typography>
          </Container>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default App;
