export class ReviewValidator {
    validateInputs(params) {
        const { companyName, source, startDate, endDate } = params;

        // Validate company name
        if (!companyName || companyName.length < 2) {
            return {
                isValid: false,
                message: 'Company name must be at least 2 characters long'
            };
        }

        // Validate source
        const validSources = ['g2', 'capterra', 'trustradius'];
        if (!validSources.includes(source)) {
            return {
                isValid: false,
                message: 'Please select a valid source'
            };
        }

        // Validate dates
        const start = new Date(startDate);
        const end = new Date(endDate);
        const now = new Date();

        if (isNaN(start.getTime()) || isNaN(end.getTime())) {
            return {
                isValid: false,
                message: 'Please provide valid start and end dates'
            };
        }

        if (start >= end) {
            return {
                isValid: false,
                message: 'Start date must be before end date'
            };
        }

        if (end > now) {
            return {
                isValid: false,
                message: 'End date cannot be in the future'
            };
        }

        // Check if date range is reasonable (not more than 2 years)
        const maxRange = 2 * 365 * 24 * 60 * 60 * 1000; // 2 years in milliseconds
        if (end - start > maxRange) {
            return {
                isValid: false,
                message: 'Date range cannot exceed 2 years'
            };
        }

        return { isValid: true };
    }

    validateReview(review) {
        const requiredFields = ['title', 'description', 'date', 'source', 'companyName'];
        
        for (const field of requiredFields) {
            if (!review[field]) {
                return {
                    isValid: false,
                    message: `Review missing required field: ${field}`
                };
            }
        }

        // Validate date format
        const reviewDate = new Date(review.date);
        if (isNaN(reviewDate.getTime())) {
            return {
                isValid: false,
                message: 'Invalid date format in review'
            };
        }

        return { isValid: true };
    }
}
