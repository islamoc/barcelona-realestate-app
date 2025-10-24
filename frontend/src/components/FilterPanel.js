import React from 'react';
import {
  Paper,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Box,
  Slider,
  FormControlLabel,
  Checkbox,
  Divider,
  Stack
} from '@mui/material';
import {
  FilterList as FilterListIcon,
  ClearAll as ClearAllIcon
} from '@mui/icons-material';

const FilterPanel = ({ filters, onFilterChange, onClearFilters }) => {
  const propertyTypes = ['Apartment', 'House', 'Penthouse', 'Duplex', 'Studio', 'Loft'];
  const neighborhoods = [
    'Eixample', 'Gracia', 'Ciutat Vella', 'Sant Marti',
    'Les Corts', 'Sarria-Sant Gervasi', 'Horta-Guinardo',
    'Nou Barris', 'Sant Andreu', 'Sants-Montjuic'
  ];
  const sources = ['Idealista', 'Fotocasa', 'Habitaclia'];

  return (
    <Paper elevation={2} className="filter-panel" sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <FilterListIcon sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Filters
        </Typography>
        <Button
          size="small"
          startIcon={<ClearAllIcon />}
          onClick={onClearFilters}
        >
          Clear
        </Button>
      </Box>

      <Stack spacing={3}>
        {/* Property Type */}
        <FormControl fullWidth size="small">
          <InputLabel>Property Type</InputLabel>
          <Select
            value={filters.propertyType}
            label="Property Type"
            onChange={(e) => onFilterChange({ propertyType: e.target.value })}
          >
            <MenuItem value="">All Types</MenuItem>
            {propertyTypes.map(type => (
              <MenuItem key={type} value={type}>{type}</MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Price Range */}
        <Box>
          <Typography gutterBottom>
            Price Range: €{filters.minPrice.toLocaleString()} - €{filters.maxPrice.toLocaleString()}
          </Typography>
          <Slider
            value={[filters.minPrice, filters.maxPrice]}
            onChange={(e, newValue) => onFilterChange({
              minPrice: newValue[0],
              maxPrice: newValue[1]
            })}
            min={0}
            max={2000000}
            step={25000}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) => `€${(value / 1000).toFixed(0)}k`}
          />
        </Box>

        {/* Bedrooms */}
        <FormControl fullWidth size="small">
          <InputLabel>Bedrooms</InputLabel>
          <Select
            value={filters.bedrooms}
            label="Bedrooms"
            onChange={(e) => onFilterChange({ bedrooms: e.target.value })}
          >
            <MenuItem value="">Any</MenuItem>
            <MenuItem value="1">1+</MenuItem>
            <MenuItem value="2">2+</MenuItem>
            <MenuItem value="3">3+</MenuItem>
            <MenuItem value="4">4+</MenuItem>
            <MenuItem value="5">5+</MenuItem>
          </Select>
        </FormControl>

        {/* Bathrooms */}
        <FormControl fullWidth size="small">
          <InputLabel>Bathrooms</InputLabel>
          <Select
            value={filters.bathrooms}
            label="Bathrooms"
            onChange={(e) => onFilterChange({ bathrooms: e.target.value })}
          >
            <MenuItem value="">Any</MenuItem>
            <MenuItem value="1">1+</MenuItem>
            <MenuItem value="2">2+</MenuItem>
            <MenuItem value="3">3+</MenuItem>
          </Select>
        </FormControl>

        {/* Square Meters */}
        <Box>
          <Typography gutterBottom>
            Size: {filters.minSqm}m² - {filters.maxSqm}m²
          </Typography>
          <Slider
            value={[filters.minSqm, filters.maxSqm]}
            onChange={(e, newValue) => onFilterChange({
              minSqm: newValue[0],
              maxSqm: newValue[1]
            })}
            min={30}
            max={300}
            step={10}
            valueLabelDisplay="auto"
            valueLabelFormat={(value) => `${value}m²`}
          />
        </Box>

        <Divider />

        {/* Neighborhood */}
        <FormControl fullWidth size="small">
          <InputLabel>Neighborhood</InputLabel>
          <Select
            value={filters.neighborhood}
            label="Neighborhood"
            onChange={(e) => onFilterChange({ neighborhood: e.target.value })}
          >
            <MenuItem value="">All Neighborhoods</MenuItem>
            {neighborhoods.map(neighborhood => (
              <MenuItem key={neighborhood} value={neighborhood}>
                {neighborhood}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Source */}
        <FormControl fullWidth size="small">
          <InputLabel>Source</InputLabel>
          <Select
            value={filters.source}
            label="Source"
            onChange={(e) => onFilterChange({ source: e.target.value })}
          >
            <MenuItem value="">All Sources</MenuItem>
            {sources.map(source => (
              <MenuItem key={source} value={source}>{source}</MenuItem>
            ))}
          </Select>
        </FormControl>

        <Divider />

        {/* Ownership Filters */}
        <Box>
          <Typography variant="subtitle2" gutterBottom>
            Ownership Type
          </Typography>
          <FormControlLabel
            control={
              <Checkbox
                checked={filters.isBankOwned}
                onChange={(e) => onFilterChange({ isBankOwned: e.target.checked })}
              />
            }
            label="Bank Owned Only"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={filters.isGovernmentOwned}
                onChange={(e) => onFilterChange({ isGovernmentOwned: e.target.checked })}
              />
            }
            label="Government Properties"
          />
        </Box>

        {/* Sort By */}
        <FormControl fullWidth size="small">
          <InputLabel>Sort By</InputLabel>
          <Select
            value={filters.sortBy}
            label="Sort By"
            onChange={(e) => onFilterChange({ sortBy: e.target.value })}
          >
            <MenuItem value="-listingInfo.listingDate">Newest First</MenuItem>
            <MenuItem value="price">Price: Low to High</MenuItem>
            <MenuItem value="-price">Price: High to Low</MenuItem>
            <MenuItem value="details.squareMeters">Size: Small to Large</MenuItem>
            <MenuItem value="-details.squareMeters">Size: Large to Small</MenuItem>
          </Select>
        </FormControl>
      </Stack>
    </Paper>
  );
};

export default FilterPanel;
