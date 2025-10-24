# Barcelona Real Estate Scraper

A full-stack web application that scrapes and aggregates real estate listings from Barcelona's top property portals (Idealista, Fotocasa, and Habitaclia).

## Features

🏢 **Multi-Source Aggregation**
- Scrapes properties from Idealista, Fotocasa, and Habitaclia
- Consolidated view of all Barcelona properties for sale

🔍 **Advanced Filtering**
- Property type (Apartment, House, Penthouse, Duplex, Studio, Loft)
- Price range with dual slider
- Bedrooms and bathrooms
- Square meters
- Days on market
- Bank-owned properties identification
- Government properties
- Neighborhood selection
- Source filtering

📊 **Real-Time Statistics**
- Total properties available
- Bank-owned percentage
- Average prices
- New listings count

🎨 **Modern UI**
- Material-UI components
- Responsive design
- Real-time filtering
- Property cards with detailed information

## Tech Stack

### Backend
- Node.js + Express
- MongoDB (database)
- Redis (caching)
- Puppeteer + Cheerio (web scraping)
- Cron jobs (automated scraping)

### Frontend
- React 18
- Material-UI
- Axios
- React Router

## Installation

### Prerequisites
- Node.js 18+
- MongoDB
- Redis (optional, for caching)

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

Backend runs on http://localhost:5000

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with backend API URL
npm start
```

Frontend runs on http://localhost:3000

## Environment Variables

### Backend (.env)
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/barcelona_realestate
REDIS_URL=redis://localhost:6379
ALLOWED_ORIGINS=http://localhost:3000
SCRAPER_RATE_LIMIT=2000
IDEALISTA_PAGES=5
FOTOCASA_PAGES=5
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## Deployment

### Using Docker

Use the provided Dockerfiles:

```bash
# Backend
docker build -f Dockerfile.backend -t barcelona-realestate-backend .
docker run -p 5000:5000 barcelona-realestate-backend

# Frontend
docker build -f Dockerfile.frontend -t barcelona-realestate-frontend .
docker run -p 80:80 barcelona-realestate-frontend
```

### Using Docker Compose

```bash
docker-compose up -d
```

### Using Easypanel

1. Push code to GitHub
2. Create project in Easypanel
3. Add services: backend, frontend, MongoDB, Redis
4. Configure environment variables
5. Deploy!

See `docs/easypanel-deployment.pdf` for detailed guide.

## API Endpoints

### Properties
- `GET /api/properties` - Get all properties with filters
- `GET /api/properties/:id` - Get single property
- `GET /api/properties/stats/summary` - Get statistics
- `GET /api/properties/by-neighborhood/:neighborhood` - Get by neighborhood

### Scraping
- `POST /api/scrape/all` - Trigger scrape of all sources
- `POST /api/scrape/:source` - Trigger scrape of specific source
- `GET /api/scrape/status` - Get scraping status

### Health
- `GET /health` - Health check

## Usage

### Manual Scraping

Trigger a manual scrape via API:

```bash
curl -X POST http://localhost:5000/api/scrape/all
```

Or scrape specific source:

```bash
curl -X POST http://localhost:5000/api/scrape/idealista
```

### Automated Scraping

The backend automatically scrapes all sources daily at 3 AM (configurable in `server.js`).

## Project Structure

```
barcelona-realestate-app/
├── backend/
│   ├── models/          # Mongoose models
│   ├── routes/          # Express routes
│   ├── scrapers/        # Web scraping logic
│   ├── utils/           # Helper functions
│   ├── middleware/      # Express middleware
│   ├── server.js        # Entry point
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── services/    # API services
│   │   └── App.js       # Main app component
│   └── package.json
├── Dockerfile.backend
├── Dockerfile.frontend
├── docker-compose.yml
└── README.md
```

## Legal & Ethical Considerations

⚠️ **Important**: This scraper is for educational purposes. When using in production:

1. **Respect robots.txt** - Check and honor robots.txt files
2. **Rate limiting** - Use delays between requests (implemented: 2-3 seconds)
3. **User agents** - Identify your scraper properly
4. **Public data only** - Only scrape publicly available data
5. **GDPR compliance** - Handle personal data responsibly
6. **Terms of Service** - Review ToS of target websites

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

This project is for educational purposes. Use responsibly and in compliance with applicable laws and website terms of service.

## Support

For issues and questions:
- Check documentation
- Review code comments
- Consult API documentation

## Roadmap

- [ ] Add more property portals
- [ ] Implement user authentication
- [ ] Email notifications for new listings
- [ ] Property comparison feature
- [ ] Price history graphs
- [ ] Favorite properties
- [ ] Search radius with maps
- [ ] Mobile app

## Acknowledgments

- Data sources: Idealista, Fotocasa, Habitaclia
- Built with Material-UI
- Scraping powered by Puppeteer and Cheerio

---

**Made with ❤️ for Barcelona property hunters**
