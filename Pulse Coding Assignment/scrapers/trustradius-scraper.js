export class TrustRadiusScraper {
    constructor() {
        this.baseUrl = 'https://www.trustradius.com';
        this.rateLimitDelay = 1500; // Conservative delay for TrustRadius
    }

    async scrapeReviews(companyName, startDate, endDate) {
        try {
            console.warn('TrustRadius Scraper: Using mock data due to CORS limitations');
            return this.getMockReviews(companyName, startDate, endDate, 'TrustRadius');
            
        } catch (error) {
            throw new Error(`TrustRadius scraping failed: ${error.message}`);
        }
    }

    getMockReviews(companyName, startDate, endDate, source) {
        const mockReviews = [
            {
                title: "Comprehensive solution for enterprise needs",
                description: "As an enterprise user, this platform meets most of our complex requirements. The scalability is impressive and the security features give us confidence. Implementation took some time but the results have been worth it.",
                date: "2024-11-18",
                rating: 4.5,
                reviewerName: "Robert C.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    jobTitle: "CTO",
                    companySize: "1000+ employees",
                    deploymentType: "Cloud",
                    reviewType: "Full Review"
                }
            },
            {
                title: "Great for mid-market companies",
                description: "Perfect fit for our mid-size company. The feature set is comprehensive without being overwhelming. Training resources are excellent and the community is active and helpful.",
                date: "2024-10-14",
                rating: 4,
                reviewerName: "Amanda T.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    jobTitle: "VP of Operations",
                    companySize: "101-500 employees",
                    deploymentType: "Hybrid",
                    reviewType: "Quick Review"
                }
            },
            {
                title: "Decent but not exceptional",
                description: "The software works for our basic needs but lacks some advanced features we were hoping for. Customer support is responsive but the knowledge base could be more comprehensive.",
                date: "2024-10-06",
                rating: 3.5,
                reviewerName: "Carlos M.",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: false,
                    jobTitle: "Business Analyst",
                    companySize: "51-100 employees",
                    deploymentType: "On-premise",
                    reviewType: "Quick Review"
                }
            },
            {
                title: "Outstanding customer service",
                description: "What sets this platform apart is their exceptional customer service. Any issues are resolved quickly and the support team is knowledgeable. The product itself is solid and reliable.",
                date: "2024-12-03",
                rating: 5,
                reviewerName: "Maria Santos",
                source: source,
                companyName: companyName,
                additionalInfo: {
                    verified: true,
                    jobTitle: "Customer Success Manager",
                    companySize: "201-1000 employees",
                    deploymentType: "Cloud",
                    reviewType: "Full Review"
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

        console.log(`TrustRadius Scraper: Found ${filteredReviews.length} reviews for ${companyName} between ${startDate} and ${endDate}`);
        return filteredReviews;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}
