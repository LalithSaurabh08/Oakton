/**
 * BACKEND: Contact Form Handler
 * File: backend/contactForm.js
 * 
 * Handles contact form submissions and stores them in Wix Data
 */

import { insert } from 'wix-data';
import wixCrmBackend from 'wix-crm-backend';

/**
 * Insert contact form submission into database
 * @param {Object} formData - Contact form data
 * @returns {Promise<Object>} Result with success status
 */
export async function insertContactSubmission(formData) {
    try {
        // Prepare data for insertion
        const submissionData = {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            submittedAt: formData.submittedAt,
            source: formData.source || 'Website',
            status: formData.status || 'New',
            ipAddress: formData.ipAddress || '',
            userAgent: formData.userAgent || ''
        };
        
        // Insert into ContactSubmissions collection
        const result = await insert('ContactSubmissions', submissionData);
        
        console.log('Contact submission inserted:', result._id);
        
        // Create or update CRM contact
        await createCRMContact(formData);
        
        return {
            success: true,
            submissionId: result._id,
            message: 'Form submitted successfully'
        };
        
    } catch (error) {
        console.error('Error inserting contact submission:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

/**
 * Create or update contact in Wix CRM
 * @param {Object} formData - Contact form data
 */
async function createCRMContact(formData) {
    try {
        const contactInfo = {
            name: {
                first: formData.name.split(' ')[0],
                last: formData.name.split(' ').slice(1).join(' ') || ''
            },
            emails: [formData.email],
            phones: [formData.phone],
            labels: ['Website Lead'],
            custom: {
                'lead-source': 'Contact Form',
                'message': formData.message
            }
        };
        
        // Check if contact exists
        const existingContact = await wixCrmBackend.findContact({
            emails: [formData.email]
        });
        
        if (existingContact) {
            // Update existing contact
            await wixCrmBackend.updateContact(existingContact._id, contactInfo);
            console.log('CRM contact updated:', existingContact._id);
        } else {
            // Create new contact
            const newContact = await wixCrmBackend.createContact(contactInfo);
            console.log('CRM contact created:', newContact._id);
        }
        
    } catch (error) {
        console.error('Error creating/updating CRM contact:', error);
        // Don't fail the whole submission if CRM update fails
    }
}

/**
 * Get all contact submissions (admin only)
 * @param {Object} options - Query options
 * @returns {Promise<Array>} List of submissions
 */
export async function getContactSubmissions(options = {}) {
    const { query } = await import('wix-data');
    
    try {
        let dataQuery = query('ContactSubmissions')
            .descending('submittedAt');
        
        // Add filters if provided
        if (options.status) {
            dataQuery = dataQuery.eq('status', options.status);
        }
        
        if (options.limit) {
            dataQuery = dataQuery.limit(options.limit);
        }
        
        const results = await dataQuery.find();
        
        return {
            success: true,
            items: results.items,
            totalCount: results.totalCount
        };
        
    } catch (error) {
        console.error('Error fetching submissions:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

/**
 * Update submission status
 * @param {string} submissionId - Submission ID
 * @param {string} status - New status
 * @returns {Promise<Object>} Update result
 */
export async function updateSubmissionStatus(submissionId, status) {
    const { update } = await import('wix-data');
    
    try {
        await update('ContactSubmissions', {
            _id: submissionId,
            status: status,
            updatedAt: new Date()
        });
        
        return {
            success: true,
            message: 'Status updated successfully'
        };
        
    } catch (error) {
        console.error('Error updating status:', error);
        return {
            success: false,
            error: error.message
        };
    }
}
