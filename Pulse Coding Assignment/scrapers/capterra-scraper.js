export class CapterraScraper {
    constructor() {
        this.baseUrl = 'https://www.capterra.com';
        this.rateLimitDelay = 1200; // Slightly longer delay for Capterra
    }

    async scrapeReviews(companyName, startDate, endDate) {
        try {
            console.warn('Capterra Scraper: Using mock data due to CORS limitations');
            return this.getMockReviews(companyName, startDate, endDate, 'Capterra');
            
        } catch (error) {
            throw new Error(`Capterra scraping failed: ${error.message}`);
        }
    }

    getMockReviews(companyName, startDate, endDate, source) {
        const mockReviews = [
            {
                title: "Excellent ROI and user experience",
                description: "This platform has transformed how we manage our operations. The ROI has been fantastic and our team adopted it quickly. The reporting features are particularly strong and help us make data-driven decisions.",
                date: "2024-11-20",
                rating: 5,
                reviewerName: "Lisa K.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    companySize: "51-200 employees",
                    industry: "Technology",
                    usageDuration: "2+ years"
                }
            },
            {
                title: "Solid software with room for growth",
                description: "We've been using this for about 6 months. It handles our basic needs well and the price point is reasonable. The integration capabilities could be expanded, but the core features work reliably.",
                date: "2024-10-12",
                rating: 4,
                reviewerName: "David L.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    companySize: "11-50 employees",
                    industry: "Marketing",
                    usageDuration: "6-12 months"
                }
            },
            {
                title: "Mixed experience",
                description: "The software has potential but we've faced some challenges with implementation. Support has been helpful but response times vary. Some features work great while others feel incomplete.",
                date: "2024-10-08",
                rating: 3,
                reviewerName: "Jennifer W.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    companySize: "201-500 employees",
                    industry: "Healthcare",
                    usageDuration: "Less than 6 months"
                }
            },
            {
                title: "Game changer for our workflow",
                description: "Incredible improvement in productivity since we started using this. The automation features save us hours every week. Setup was smooth and the learning curve was manageable.",
                date: "2024-12-05",
                rating: 5,
                reviewerName: "Alex Rodriguez",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    companySize: "101-500 employees",
                    industry: "Finance",
                    usageDuration: "1-2 years"
                }
            }
        ];

        // Filter by date range
        const start = new Date(startDate);
        const end = new Date(endDate);
        
        const filteredReviews = mockReviews.filter(review => {
            const reviewDate = new Date(review.date);
            return reviewDate >= start && reviewDate <= end;
        });

        console.log(`Capterra Scraper: Found ${filteredReviews.length} reviews for ${companyName} between ${startDate} and ${endDate}`);
        return filteredReviews;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
