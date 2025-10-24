import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Button,
  Stack,
  IconButton
} from '@mui/material';
import {
  Bed as BedIcon,
  Bathtub as BathtubIcon,
  SquareFoot as SquareFootIcon,
  LocationOn as LocationIcon,
  Favorite as FavoriteIcon,
  FavoriteBorder as FavoriteBorderIcon
} from '@mui/icons-material';

const PropertyCard = ({ property }) => {
  const getDaysColor = (days) => {
    if (days <= 7) return 'success';
    if (days <= 30) return 'info';
    if (days <= 60) return 'warning';
    return 'error';
  };

  const getDaysLabel = (days) => {
    if (days <= 7) return `NEW - ${days}d`;
    if (days <= 30) return `${days} days`;
    if (days <= 60) return `${days} days`;
    return `${days}+ days`;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <Card
      className="property-card"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        '&:hover': {
          boxShadow: 6
        }
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="div"
          sx={{
            height: 200,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Typography variant="h4" sx={{ color: 'white', opacity: 0.5 }}>
            {property.details.propertyType}
          </Typography>
        </CardMedia>

        <IconButton
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            '&:hover': { backgroundColor: 'rgba(255, 255, 255, 1)' }
          }}
          size="small"
        >
          <FavoriteBorderIcon />
        </IconButton>

        {property.listingInfo.isBankOwned && (
          <Chip
            label="Bank Owned"
            size="small"
            sx={{
              position: 'absolute',
              top: 8,
              left: 8,
              backgroundColor: '#ffd700',
              color: '#000',
              fontWeight: 600
            }}
          />
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h5" component="div" gutterBottom sx={{ fontWeight: 600 }}>
          {formatPrice(property.price)}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 0.5 }}
        >
          <LocationIcon fontSize="small" />
          {property.location.neighborhood}, Barcelona
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mb: 2,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            minHeight: '3em'
          }}
        >
          {property.title}
        </Typography>

        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <BedIcon fontSize="small" color="action" />
            <Typography variant="body2">{property.details.bedrooms || 0}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <BathtubIcon fontSize="small" color="action" />
            <Typography variant="body2">{property.details.bathrooms || 0}</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <SquareFootIcon fontSize="small" color="action" />
            <Typography variant="body2">{property.details.squareMeters || 0}m²</Typography>
          </Box>
        </Stack>

        <Stack direction="row" spacing={1} sx={{ mb: 2 }} flexWrap="wrap">
          <Chip
            label={getDaysLabel(property.daysOnMarket)}
            size="small"
            color={getDaysColor(property.daysOnMarket)}
          />
          <Chip
            label={property.listingInfo.source}
            size="small"
            variant="outlined"
          />
          {property.pricePerSqm > 0 && (
            <Chip
              label={`${property.pricePerSqm}€/m²`}
              size="small"
              variant="outlined"
            />
          )}
        </Stack>

        <Button variant="contained" fullWidth>
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default PropertyCard;
