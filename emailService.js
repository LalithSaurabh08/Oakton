/**
 * BACKEND: Email Service
 * File: backend/emailService.js
 * 
 * Handles email notifications for contact form submissions
 */

import { sendEmail } from 'wix-email-backend';

/**
 * Send email notification when contact form is submitted
 * @param {Object} formData - Contact form data
 * @returns {Promise<Object>} Email send result
 */
export async function sendContactEmail(formData) {
    try {
        // Email to practice staff
        const staffEmail = await sendToStaff(formData);
        
        // Confirmation email to patient
        const patientEmail = await sendToPatient(formData);
        
        return {
            success: true,
            staffEmailSent: staffEmail.success,
            patientEmailSent: patientEmail.success
        };
        
    } catch (error) {
        console.error('Error sending emails:', error);
        return {
            success: false,
            error: error.message
        };
    }
}

/**
 * Send notification to practice staff
 * @param {Object} formData - Contact form data
 */
async function sendToStaff(formData) {
    const emailContent = {
        from: {
            email: 'noreply@oaktonfootankle.com',
            name: 'Oakton Foot & Ankle Website'
        },
        to: [
            'office@oaktonfootankle.com', // Replace with actual office email
            'admin@oaktonfootankle.com'   // Add additional recipients
        ],
        subject: `New Contact Form Submission - ${formData.name}`,
        body: generateStaffEmailBody(formData),
        htmlBody: generateStaffEmailHTML(formData)
    };
    
    try {
        await sendEmail(emailContent);
        console.log('Staff notification email sent');
        return { success: true };
    } catch (error) {
        console.error('Error sending staff email:', error);
        return { success: false };
    }
}

/**
 * Send confirmation to patient
 * @param {Object} formData - Contact form data
 */
async function sendToPatient(formData) {
    const emailContent = {
        from: {
            email: 'office@oaktonfootankle.com',
            name: 'Oakton Foot & Ankle Center'
        },
        to: [formData.email],
        subject: 'Thank You for Contacting Oakton Foot & Ankle Center',
        body: generatePatientEmailBody(formData),
        htmlBody: generatePatientEmailHTML(formData)
    };
    
    try {
        await sendEmail(emailContent);
        console.log('Patient confirmation email sent');
        return { success: true };
    } catch (error) {
        console.error('Error sending patient email:', error);
        return { success: false };
    }
}

/**
 * Generate plain text email body for staff
 */
function generateStaffEmailBody(formData) {
    return `
New Contact Form Submission

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

Message:
${formData.message}

Submitted: ${formData.submittedAt.toLocaleString()}
Source: ${formData.source}

---
This is an automated message from the Oakton Foot & Ankle website.
Please respond to the patient within 24 hours.
    `.trim();
}

/**
 * Generate HTML email body for staff
 */
function generateStaffEmailHTML(formData) {
    return `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #2A3342;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background: linear-gradient(135deg, #698D59 0%, #338F87 100%);
            color: white;
            padding: 30px;
            border-radius: 8px 8px 0 0;
            text-align: center;
        }
        .content {
            background: #ffffff;
            padding: 30px;
            border: 1px solid #DDE3D9;
            border-top: none;
        }
        .field {
            margin-bottom: 20px;
        }
        .field-label {
            font-weight: 600;
            color: #698D59;
            margin-bottom: 5px;
        }
        .field-value {
            padding: 10px;
            background: #FAFBF8;
            border-radius: 4px;
            border-left: 3px solid #698D59;
        }
        .message-box {
            background: #FAFBF8;
            padding: 15px;
            border-radius: 8px;
            border: 1px solid #DDE3D9;
            margin-top: 10px;
        }
        .action-button {
            display: inline-block;
            background: linear-gradient(135deg, #698D59 0%, #338F87 100%);
            color: white;
            padding: 12px 30px;
            text-decoration: none;
            border-radius: 8px;
            margin-top: 20px;
        }
        .footer {
            text-align: center;
            color: #7A8494;
            font-size: 12px;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #DDE3D9;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🩺 New Contact Form Submission</h1>
    </div>
    <div class="content">
        <p style="font-size: 16px; margin-bottom: 20px;">
            A potential patient has submitted a contact form on your website.
        </p>
        
        <div class="field">
            <div class="field-label">👤 Name</div>
            <div class="field-value">${formData.name}</div>
        </div>
        
        <div class="field">
            <div class="field-label">📧 Email</div>
            <div class="field-value">
                <a href="mailto:${formData.email}">${formData.email}</a>
            </div>
        </div>
        
        <div class="field">
            <div class="field-label">📞 Phone</div>
            <div class="field-value">
                <a href="tel:${formData.phone}">${formData.phone}</a>
            </div>
        </div>
        
        <div class="field">
            <div class="field-label">💬 Message</div>
            <div class="message-box">${formData.message}</div>
        </div>
        
        <div class="field">
            <div class="field-label">📅 Submitted</div>
            <div class="field-value">${formData.submittedAt.toLocaleString()}</div>
        </div>
        
        <a href="tel:${formData.phone}" class="action-button">📞 Call Patient</a>
        <a href="mailto:${formData.email}" class="action-button">📧 Send Email</a>
    </div>
    <div class="footer">
        <p>This is an automated message from the Oakton Foot & Ankle website.</p>
        <p>Please respond to the patient within 24 hours.</p>
    </div>
</body>
</html>
    `.trim();
}

/**
 * Generate plain text confirmation for patient
 */
function generatePatientEmailBody(formData) {
    return `
Dear ${formData.name},

Thank you for contacting Oakton Foot & Ankle Center!

We have received your message and one of our team members will respond within 24 hours. 

Your Contact Information:
Email: ${formData.email}
Phone: ${formData.phone}

Your Message:
${formData.message}

In the meantime, if you have an urgent concern or need immediate assistance, please call our office at (703) 352-8888.

We look forward to helping you achieve healthy, pain-free feet!

Best regards,
Oakton Foot & Ankle Center Team

Office: (703) 352-8888
Address: Fairfax, VA
Hours: Monday-Friday, 9:00 AM - 5:00 PM
Website: www.oaktonfootankle.com
    `.trim();
}

/**
 * Generate HTML confirmation for patient
 */
function generatePatientEmailHTML(formData) {
    return `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #2A3342;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background: #FAFBF8;
        }
        .container {
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 16px rgba(0,0,0,0.1);
        }
        .header {
            background: linear-gradient(135deg, #698D59 0%, #338F87 100%);
            color: white;
            padding: 40px 30px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
        }
        .content {
            padding: 40px 30px;
        }
        .greeting {
            font-size: 18px;
            margin-bottom: 20px;
        }
        .info-box {
            background: #FAFBF8;
            border-left: 4px solid #698D59;
            padding: 20px;
            margin: 20px 0;
            border-radius: 4px;
        }
        .contact-info {
            background: linear-gradient(135deg, rgba(105,141,89,0.1) 0%, rgba(51,143,135,0.1) 100%);
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
        }
        .contact-info h3 {
            color: #698D59;
            margin-top: 0;
        }
        .contact-item {
            margin: 10px 0;
        }
        .button {
            display: inline-block;
            background: linear-gradient(135deg, #698D59 0%, #338F87 100%);
            color: white;
            padding: 14px 32px;
            text-decoration: none;
            border-radius: 8px;
            margin: 20px 10px 20px 0;
            font-weight: 600;
        }
        .footer {
            background: #2A3342;
            color: rgba(255,255,255,0.8);
            text-align: center;
            padding: 30px;
        }
        .footer a {
            color: #698D59;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>✅ Message Received!</h1>
        </div>
        
        <div class="content">
            <p class="greeting">Dear ${formData.name},</p>
            
            <p>
                Thank you for contacting <strong>Oakton Foot & Ankle Center</strong>! 
                We have received your message and one of our team members will respond within 24 hours.
            </p>
            
            <div class="info-box">
                <strong>📋 Your Submission Details:</strong><br><br>
                <strong>Email:</strong> ${formData.email}<br>
                <strong>Phone:</strong> ${formData.phone}<br><br>
                <strong>Your Message:</strong><br>
                ${formData.message}
            </div>
            
            <div class="contact-info">
                <h3>📞 Need Immediate Assistance?</h3>
                <div class="contact-item">
                    <strong>Phone:</strong> (703) 352-8888
                </div>
                <div class="contact-item">
                    <strong>Hours:</strong> Monday-Friday, 9:00 AM - 5:00 PM
                </div>
                <div class="contact-item">
                    <strong>Location:</strong> Fairfax, VA
                </div>
                <a href="tel:7033528888" class="button">📞 Call Us Now</a>
                <a href="https://www.oaktonfootankle.com" class="button">🌐 Visit Website</a>
            </div>
            
            <p>
                We look forward to helping you achieve healthy, pain-free feet!
            </p>
            
            <p style="margin-top: 30px;">
                Best regards,<br>
                <strong>Oakton Foot & Ankle Center Team</strong>
            </p>
        </div>
        
        <div class="footer">
            <p><strong>Oakton Foot & Ankle Center</strong></p>
            <p>Expert Podiatric Care in Fairfax, VA</p>
            <p>
                <a href="tel:7033528888">(703) 352-8888</a> | 
                <a href="https://www.oaktonfootankle.com">www.oaktonfootankle.com</a>
            </p>
            <p style="font-size: 12px; margin-top: 20px; opacity: 0.7;">
                This is an automated confirmation email. Please do not reply to this message.
            </p>
        </div>
    </div>
</body>
</html>
    `.trim();
}

/**
 * Send appointment reminder email
 * @param {Object} appointmentData - Appointment details
 */
export async function sendAppointmentReminder(appointmentData) {
    const emailContent = {
        from: {
            email: 'office@oaktonfootankle.com',
            name: 'Oakton Foot & Ankle Center'
        },
        to: [appointmentData.patientEmail],
        subject: `Appointment Reminder - ${appointmentData.date}`,
        body: `
Dear ${appointmentData.patientName},

This is a friendly reminder about your upcoming appointment:

Date: ${appointmentData.date}
Time: ${appointmentData.time}
Doctor: ${appointmentData.doctorName}

Location:
Oakton Foot & Ankle Center
Fairfax, VA

If you need to reschedule, please call us at (703) 352-8888.

See you soon!
Oakton Foot & Ankle Center
        `.trim()
    };
    
    try {
        await sendEmail(emailContent);
        return { success: true };
    } catch (error) {
        console.error('Error sending reminder:', error);
        return { success: false };
    }
}
