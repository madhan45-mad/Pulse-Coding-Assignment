import { G2Scraper } from './scrapers/g2-scraper.js';
import { CapterraScraper } from './scrapers/capterra-scraper.js';
import { TrustRadiusScraper } from './scrapers/trustradius-scraper.js';
import { ReviewValidator } from './utils/validator.js';
import { FileExporter } from './utils/exporter.js';

class ReviewScraperApp {
    constructor() {
        this.scrapers = {
            g2: new G2Scraper(),
            capterra: new CapterraScraper(),
            trustradius: new TrustRadiusScraper()
        };

        this.validator = new ReviewValidator();
        this.exporter = new FileExporter();

        this.initializeEventListeners();
        this.setDefaultDates();
    }

    initializeEventListeners() {
        const form = document.getElementById('scrapeForm');
        form.addEventListener('submit', this.handleFormSubmit.bind(this));
    }

    setDefaultDates() {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 3); // Default to last 3 months

        document.getElementById('endDate').value = endDate.toISOString().split('T')[0];
        document.getElementById('startDate').value = startDate.toISOString().split('T')[0];
    }

    async handleFormSubmit(event) {
        event.preventDefault();

        const formData = new FormData(event.target);
        const params = {
            companyName: formData.get('companyName').trim(),
            source: formData.get('source'),
            startDate: formData.get('startDate'),
            endDate: formData.get('endDate')
        };

        // Validate inputs
        const validation = this.validator.validateInputs(params);
        if (!validation.isValid) {
            this.showStatus('error', validation.message);
            return;
        }

        await this.scrapeReviews(params);
    }

    async scrapeReviews(params) {
        const { companyName, source, startDate, endDate } = params;

        this.showStatus('loading', `Scraping reviews from ${source.toUpperCase()} for ${companyName}...`);
        this.hideResults();

        try {
            const scraper = this.scrapers[source];
            if (!scraper) {
                throw new Error(`Scraper for ${source} not found`);
            }

            const reviews = await scraper.scrapeReviews(companyName, startDate, endDate);

            if (reviews.length === 0) {
                this.showStatus('error', 'No reviews found for the specified criteria. Try adjusting your date range or check the console for more details.');
                return;
            }

            this.showStatus('success', `Successfully scraped ${reviews.length} reviews!`);
            this.showResults(reviews, params);

        } catch (error) {
            console.error('Scraping error:', error);
            this.showStatus('error', `Error: ${error.message}`);
        }
    }

    showStatus(type, message) {
        const statusEl = document.getElementById('status');
        statusEl.className = `status ${type}`;
        statusEl.textContent = message;
        statusEl.classList.remove('hidden');
    }

    hideResults() {
        document.getElementById('results').classList.add('hidden');
    }

    showResults(reviews, params) {
        const resultsEl = document.getElementById('results');

        resultsEl.innerHTML = `
            <h3>Scraping Results</h3>
            <div class="review-count">
                Found ${reviews.length} reviews for ${params.companyName} from ${params.source.toUpperCase()}
                <br>Date range: ${params.startDate} to ${params.endDate}
            </div>
            <button class="download-btn" onclick="app.downloadResults()">
                Download JSON
            </button>
            <div class="review-preview">
                ${this.generateReviewPreview(reviews.slice(0, 5))}
                ${reviews.length > 5 ? `<p><em>... and ${reviews.length - 5} more reviews</em></p>` : ''}
            </div>
        `;

        resultsEl.classList.remove('hidden');
        this.currentReviews = reviews;
        this.currentParams = params;
    }

    generateReviewPreview(reviews) {
        return reviews.map(review => `
            <div class="review-item">
                <div class="review-title">${this.escapeHtml(review.title)}</div>
                <div class="review-meta">
                    Date: ${review.date} | Rating: ${review.rating || 'N/A'} | 
                    Reviewer: ${review.reviewerName || 'Anonymous'}
                </div>
                <div class="review-text">
                    ${this.escapeHtml(review.description.substring(0, 200))}${review.description.length > 200 ? '...' : ''}
                </div>
            </div>
        `).join('');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    downloadResults() {
        if (!this.currentReviews) {
            this.showStatus('error', 'No reviews to download');
            return;
        }

        this.exporter.exportToJSON(this.currentReviews, this.currentParams);
    }
}

// Initialize the app
const app = new ReviewScraperApp();
window.app = app; // Make it globally accessible for onclick handlers
