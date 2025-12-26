export class G2Scraper {
    constructor() {
        this.baseUrl = 'https://www.g2.com';
        this.rateLimitDelay = 1000; // 1 second between requests
    }

    async scrapeReviews(companyName, startDate, endDate) {
        try {
            // In a real implementation, you would need a proxy server or CORS-enabled endpoint
            // For demonstration, we'll use mock data
            console.warn('G2 Scraper: Using mock data due to CORS limitations');
            
            return this.getMockReviews(companyName, startDate, endDate, 'G2');
            
        } catch (error) {
            throw new Error(`G2 scraping failed: ${error.message}`);
        }
    }

    getMockReviews(companyName, startDate, endDate, source) {
        // Generate mock reviews with more recent dates
        const mockReviews = [
            {
                title: "Great product with excellent support",
                description: "I've been using this software for over a year now and it has significantly improved our workflow. The customer support team is responsive and helpful. The interface is intuitive and the features are robust.",
                date: "2024-11-15",
                rating: 5,
                reviewerName: "John D.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    helpfulVotes: 12,
                    reviewerTitle: "Product Manager"
                }
            },
            {
                title: "Good value for money",
                description: "The software does what it promises. Setup was straightforward and the learning curve wasn't too steep. Some features could be more advanced, but overall it's a solid choice for small to medium businesses.",
                date: "2024-10-28",
                rating: 4,
                reviewerName: "Sarah M.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    helpfulVotes: 8,
                    reviewerTitle: "Operations Director"
                }
            },
            {
                title: "Could be better",
                description: "While the core functionality works well, I've encountered some bugs and the mobile app needs improvement. Customer service response time could be faster. It's decent but there's room for improvement.",
                date: "2024-10-05",
                rating: 3,
                reviewerName: "Mike R.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: false,
                    helpfulVotes: 3,
                    reviewerTitle: "IT Specialist"
                }
            },
            {
                title: "Excellent for team collaboration",
                description: "This platform has revolutionized how our team collaborates. The real-time features are fantastic and the integration with other tools is seamless. Highly recommended for any growing business.",
                date: "2024-12-01",
                rating: 5,
                reviewerName: "Emily Chen",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    helpfulVotes: 15,
                    reviewerTitle: "Team Lead"
                }
            },
            {
                title: "Solid choice with minor issues",
                description: "Overall satisfied with the product. It handles our daily operations well, though there are occasional glitches. The pricing is competitive and customer support is generally helpful.",
                date: "2024-11-22",
                rating: 4,
                reviewerName: "David Wilson",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    helpfulVotes: 7,
                    reviewerTitle: "Business Owner"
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

        console.log(`G2 Scraper: Found ${filteredReviews.length} reviews for ${companyName} between ${startDate} and ${endDate}`);
        return filteredReviews;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
