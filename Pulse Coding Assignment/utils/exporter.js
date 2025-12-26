export class FileExporter {
    exportToJSON(reviews, params) {
        const exportData = {
            metadata: {
                companyName: params.companyName,
                source: params.source,
                dateRange: {
                    start: params.startDate,
                    end: params.endDate
                },
                totalReviews: reviews.length,
                exportedAt: new Date().toISOString(),
                scraper: 'SaaS Review Scraper v1.0'
            },
            reviews: reviews
        };

        const jsonString = JSON.stringify(exportData, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${params.companyName}_${params.source}_reviews_${params.startDate}_to_${params.endDate}.json`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    }

    exportToCSV(reviews, params) {
        const headers = ['Title', 'Description', 'Date', 'Rating', 'Reviewer', 'Source', 'Company'];
        const csvRows = [headers.join(',')];

        reviews.forEach(review => {
            const row = [
                this.escapeCsvField(review.title),
                this.escapeCsvField(review.description),
                review.date,
                review.rating || '',
                this.escapeCsvField(review.reviewerName || ''),
                review.source,
                this.escapeCsvField(review.companyName)
            ];
            csvRows.push(row.join(','));
        });

        const csvString = csvRows.join('\n');
        const blob = new Blob([csvString], { type: 'text/csv' });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${params.companyName}_${params.source}_reviews_${params.startDate}_to_${params.endDate}.csv`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    }

    escapeCsvField(field) {
        if (typeof field !== 'string') return '';

        // Escape quotes and wrap in quotes if contains comma, quote, or newline
        if (field.includes(',') || field.includes('\"') || field.includes('\\n')) {
            return `\"${field.replace(/\"/g, '\"\"')}\"`;
        }
        return field;
    }
}