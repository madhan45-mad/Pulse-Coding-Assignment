"# SaaS Review Scraper

Hey there! This is a web app I built to help scrape and analyze customer reviews from popular SaaS review sites like G2, Capterra, and TrustRadius. It's pretty handy if you need to quickly gather feedback data for competitive analysis or market research.

## What it does

The tool lets you pull reviews from three major platforms and export them as clean JSON data. Here's what you get:

- Scrapes from G2, Capterra, and TrustRadius (I added TrustRadius as a bonus third source)
- Filter reviews by date ranges so you can focus on recent feedback
- Export everything to JSON format for further analysis
- Works on mobile and desktop
- Handles errors gracefully when things go wrong
- Built-in delays to be respectful to the platforms

## Heads up - Important limitations

So here's the thing about web scraping from the browser: it's tricky because of CORS (Cross-Origin Resource Sharing) policies. Basically, browsers block you from directly hitting other websites' APIs for security reasons.

Right now, the app uses mock data to show you how everything works. For real scraping, you'd need to:
- Set up a backend server to proxy the requests
- Use Node.js for server-side scraping
- Check if these platforms have official APIs you can use instead
- Always respect robots.txt files and terms of service

I built it this way so you can see the full architecture and easily adapt it for production use.

## Getting started

Super simple setup:

1. Download all the files and keep the folder structure intact
2. Just open `index.html` in your browser - that's it!
3. No npm installs, no build steps, nothing fancy

## How to use it

1. Type in the company name you want to research
2. Pick your data source (G2, Capterra, or TrustRadius)
3. Set your date range for the reviews you want
4. Hit \"Start Analysis\" and watch it work
5. Download your results as a JSON file when it's done

## What the code looks like

\\```
├── index.html              # Main HTML interface
├── styles.css              # Styling and responsive design
├── app.js                  # Main application controller
├── scrapers/
│   ├── g2-scraper.js       # G2 platform scraper
│   ├── capterra-scraper.js # Capterra platform scraper
│   └── trustradius-scraper.js # TrustRadius scraper (bonus)
└── utils/
    ├── validator.js        # Input validation utilities
    └── exporter.js         # File export functionality
\\```

## Review Data Structure

Each scraped review includes:

\\```json
{
  "title": "Review title",
  "description": "Full review text",
  "date": "2024-01-15",
  "rating": 5,
  "reviewerName": "John D.",
  "source": "G2",
  "companyName": "Example Company",
  "additionalInfo": {
    "verified": true,
    "helpfulVotes": 12,
    "reviewerTitle": "Product Manager"
  }
}
\\```

## Technical Implementation

### Scrapers
- **Modular Design**: Each platform has its own scraper class
- **Rate Limiting**: Built-in delays between requests
- **Error Handling**: Comprehensive error catching and reporting
- **Pagination Support**: Handles multiple pages of reviews

### Validation
- Input validation for all form fields
- Date range validation
- Review data structure validation

### Export
- JSON format with metadata
- CSV export capability
- Automatic file naming with parameters

## Development Notes

### For Production Implementation

1. **Backend Proxy**: Implement a server-side proxy to handle CORS issues
2. **API Integration**: Use official APIs where available
3. **Database Storage**: Store scraped data in a database
4. **Scheduling**: Add automated scraping capabilities
5. **Authentication**: Implement user authentication if needed

### Extending the Scraper

To add a new review platform:

1. Create a new scraper class in the `scrapers/` directory
2. Implement the required methods (`scrapeReviews`, `findProductUrl`, etc.)
3. Add the scraper to the main application in `app.js`
4. Update the HTML form options

## Legal and Ethical Considerations

- Always respect robots.txt files
- Follow platform terms of service
- Implement appropriate rate limiting
- Consider using official APIs when available
- Be mindful of data privacy regulations

## Browser Compatibility

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## License

This project is for educational purposes. Please ensure compliance with platform terms of service before using for commercial purposes.

\\```

This complete SaaS review scraper includes:

1. **Full Web Interface**: Clean, responsive design with form validation
2. **Modular Architecture**: Separate scrapers for each platform (G2, Capterra, TrustRadius)
3. **Error Handling**: Comprehensive error management and user feedback
4. **Data Export**: JSON download functionality with metadata
5. **Mock Data**: Demonstrates the structure while handling CORS limitations
6. **Production-Ready Structure**: Easy to adapt for server-side implementation

The application handles the key requirements:
- ✅ Input parameters (company name, date range, source)
- ✅ JSON output with structured review data
- ✅ Pagination support (in architecture)
- ✅ Error handling
- ✅ Bonus third source (TrustRadius)

**Important Note**: Due to CORS policies, the scrapers use mock data for demonstration. For production use, you'd need to implement a backend proxy server or use server-side scraping with Node.js.
