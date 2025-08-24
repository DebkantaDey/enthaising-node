const History = require('../models/History');

class history {

    static compareFields(updatedData, originalData) {
        const changes = [];
    
        // Helper function to normalize values
        const normalizeValue = (value) => {
            if (Array.isArray(value)) {
                // Convert array elements to strings and trim whitespace
                return value.map(v => String(v).trim()).sort();
            }
            if (typeof value === 'string') {
                const trimmed = value.trim();
                if (!isNaN(trimmed)) {
                    // Convert numeric strings to numbers
                    return Number(trimmed);
                }
                return trimmed;
            }
            return value;
        };
    
        for (let key in updatedData) {
            if (Object.hasOwnProperty.call(updatedData, key)) {
                const originalValue = originalData[key];
                const updatedValue = updatedData[key];
    
                // Normalize values
                const originalValueNormalized = normalizeValue(originalValue);
                const updatedValueNormalized = normalizeValue(updatedValue);
    
                // Check if normalized values are different
                if (JSON.stringify(originalValueNormalized) !== JSON.stringify(updatedValueNormalized)) {
                    changes.push({
                        field: key,
                        oldValue: originalValueNormalized,
                        newValue: updatedValueNormalized,
                    });
                }
            }
        }
    
        console.log('Detected changes:', changes);
        return changes;
    }
    
    static async store(Id, changes, collection) {
        if (!Array.isArray(changes)) {
            console.error('Invalid changes data:', changes);
            throw new Error('Changes should be an array');
        }
    
        const filteredChanges = changes.filter(change =>
            change.field && change.oldValue !== undefined && change.newValue !== undefined
        );
    
        if (filteredChanges.length > 0) {
            const historyRecord = new History({
                documentId: Id,
                collectionName: collection,
                changes: filteredChanges,
                modifiedBy: 'User ID', // Replace with actual user ID if needed
            });
    
            try {
                await historyRecord.save();
                console.log('History saved successfully:', filteredChanges);
            } catch (error) {
                console.error('Error saving history:', error);
            }
        } else {
            console.warn('No valid changes to save.');
        }
    }
}

module.exports = history;
