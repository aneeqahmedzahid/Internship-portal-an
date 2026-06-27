import https from 'https';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { logError } from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env'), override: true });

const apiKey = (process.env.BREVO_API_KEY || '').trim();
const senderEmail = (process.env.SENDER_EMAIL || '').trim();
const senderName = process.env.SENDER_NAME || 'DIMS Portal';

const getAppUrl = () => {
    // Priority: .env value -> Local Dev Default -> Production Fallback
    const envUrl = process.env.FRONTEND_URL;
    if (envUrl && !envUrl.includes('csinternships.cuiatd.edu.pk')) return envUrl;
    
    const isLocal = process.env.NODE_ENV !== 'production' || 
                   process.env.PORT === '5000' || 
                   process.cwd().includes('Users');

    if (isLocal) {
        return 'http://localhost:5173';
    }
    return 'https://csinternships.cuiatd.edu.pk';
};

console.log(`[EMAIL_SERVICE] Initialized for sender: ${senderEmail}`);
if (!apiKey) console.warn('[EMAIL_SERVICE] WARNING: BREVO_API_KEY is missing. Emails will be logged to console only.');

const agent = new https.Agent({ keepAlive: true, maxSockets: 10 });

const rawSend = async (to, subject, text, html = null) => {
    const isLocal = !apiKey || 
                    apiKey.startsWith('xkeysib-') && apiKey.length < 50 || // Placeholder check
                    process.env.NODE_ENV === 'development' ||
                    process.env.DEBUG_EMAILS === 'true';

    if (isLocal) {
        console.log('\n' + '='.repeat(50));
        console.log('📧 [LOCAL_EMAIL_DEBUG]');
        console.log(`To:      ${to}`);
        console.log(`Subject: ${subject}`);
        console.log(`Body:    ${text || 'HTML Content (see below)'}`);
        if (html) console.log(`HTML:    Included (${html.length} chars)`);
        console.log('='.repeat(50) + '\n');
        
        return { success: true, status: 200, message: 'Local development mode: Email logged to console.' };
    }

    const timestamp = new Date().toLocaleTimeString();
    const bodyData = {
        sender: { name: senderName, email: senderEmail },
        to: Array.isArray(to) ? to.map(e => ({ email: e })) : [{ email: to }],
        subject: subject.includes('[') ? subject : `${subject} [${timestamp}]`
    };

    if (text) bodyData.textContent = text;
    if (html) bodyData.htmlContent = html;

    const body = JSON.stringify(bodyData);

    const options = {
        hostname: 'api.brevo.com',
        path: '/v3/smtp/email',
        method: 'POST',
        agent,
        headers: {
            'accept': 'application/json',
            'api-key': apiKey,
            'content-type': 'application/json',
            'Content-Length': Buffer.byteLength(body)
        }
    };

    return new Promise((resolve) => {
        const start = Date.now();
        const req = https.request(options, (res) => {
            let resData = '';
            res.on('data', chunk => resData += chunk);
            res.on('end', () => {
                const duration = Date.now() - start;
                const status = res.statusCode;
                if (status >= 200 && status < 300) {
                    console.log(`[BREVO] Success (${duration}ms) -> ${to}`);
                    resolve({ success: true, status });
                } else {
                    console.error(`[BREVO] HTTP ${status} (${duration}ms):`, resData);
                    resolve({ success: false, status, error: resData });
                }
            });
        });

        req.on('error', (err) => {
            console.error('[BREVO] Request Error:', err.message);
            resolve({ success: false, error: err.message });
        });

        req.on('timeout', () => {
            req.destroy();
            resolve({ success: false, error: 'Connection Timeout' });
        });

        req.setTimeout(15000);
        req.write(body);
        req.end();
    });
};

const sendMail = async (to, subject, text) => {
    try {
        const result = await rawSend(to, subject, text);
        if (!result.success && !apiKey) {
            // Already handled in rawSend if isLocal
            return result;
        }
        if (!result.success) {
            await logError(new Error(`Brevo Fail: ${result.error}`), null, `MAIL_SEND_FAIL: ${to}`);
        }
        return result;
    } catch (error) {
        await logError(error, null, `MAIL_SYSTEM_ERROR: ${to}`);
        return { success: false, error: error.message };
    }
};


export const sendVerificationEmail = async (email, password = 'Megamix@123') => {
    const text = `DIMS Portal: Account Verified\n--\nYour account has been successfully registered and verified.\n\nLogin Email: ${email}\nDefault Password: ${password}\n\nLogin here: ${getAppUrl()}/login\n\nPlease change your password after logging in for security.\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'Your DIMS Account Credentials', text);
};

export const sendFacultyNominationEmail = async (email, token, name) => {
    const url = `${getAppUrl()}/faculty/activate/${token}`;
    const text = `Dear ${name},\n\nYou have been nominated as a Faculty Supervisor. Activate here: ${url}\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'Faculty Nomination: DIMS Portal', text);
};

export const sendAssignmentConfirmationEmail = async (email, name, details) => {
    const text = `Dear ${name},\n\nYour placement at ${details.companyName} is confirmed.\n\nDashboard: ${getAppUrl()}/dashboard\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'Internship Assignment Confirmed', text);
};

export const sendFacultyAssignmentNotificationEmail = async (email, name, details) => {
    const text = `Dear ${name},\n\nNew student ${details.studentName} is assigned to you.\n\nDashboard: ${getAppUrl()}/faculty\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, `New Student Assigned: ${details.studentName}`, text);
};

export const sendSupervisorAssignmentNotificationEmail = async (email, name, details) => {
    const text = `Dear ${name},\n\n${details.studentName} is assigned to your supervision at ${details.companyName}.\n\nManage: ${getAppUrl()}/supervisor\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, `Official Placement: ${details.studentName}`, text);
};

export const sendFacultyPasswordResetEmail = async (email, pw, name) => {
    const text = `Dear ${name},\n\nYour password has been reset.\n\nEmail: ${email}\nTemporary Password: ${pw}\n\nLog in: ${getAppUrl()}/login\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'DIMS: Password Reset', text);
};

export const sendPasswordResetCode = async (email, code) => {
    const text = `DIMS: Password reset code is ${code}.\nValid for 10 minutes.\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'DIMS: Security Verification', text);
};

export const sendSecondaryEmailVerificationCode = async (email, code) => {
    const text = `DIMS: Verification code is ${code} to link your secondary email.\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'DIMS: Email Linking', text);
};

export const sendSecondaryEmailLinkedConfirmation = async (email, primary) => {
    const text = `Success! ${email} is linked to ${primary}.\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'DIMS: Email Linked', text);
};

export const sendStudentActivationEmail = async (email, name, tempPw = 'Megamix@123') => {
    const text = `Dear ${name},\n\nWelcome to DIMS Portal! Your account has been professionally activated.\n\nLogin Email: ${email}\nTemporary Password: ${tempPw}\n\nLogin here: ${getAppUrl()}/login\n\nPlease change your password after logging in.\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'Your DIMS Account is Ready', text);
};

export const sendCompanySupervisorActivationEmail = async (email, token, name, company) => {
    const text = `Dear ${name},\n\nYou are site supervisor for ${company}. Activate here: ${getAppUrl()}/supervisor/activate/${token}\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
    return await sendMail(email, 'DIMS: Supervisor Activation', text);
};

export const sendBulkEmailService = async (recipients, subject, content) => {
    try {
        const text = `DIMS Portal: Official Announcement\n---------------------------------\n${content}\n\nVisit: ${getAppUrl()}\n\nWith Regards,\nSystem Administrator\nDigital Internship Management System (DIMS)\nCOMSATS University Islamabad, Abbottabad Campus\nFor Query : csinternshipoffice@cuiatd.edu.pk`;
        
        const isLocal = !apiKey || 
                        process.env.NODE_ENV === 'development' ||
                        process.env.DEBUG_EMAILS === 'true';

        if (isLocal) {
            console.log('\n' + '='.repeat(50));
            console.log('📧 [LOCAL_BULK_EMAIL_DEBUG]');
            console.log(`To (BCC): ${recipients.length} recipients`);
            console.log(`Subject:  ${subject}`);
            console.log(`Content:  ${content.substring(0, 100)}...`);
            console.log('='.repeat(50) + '\n');
            return { success: true };
        }

        const bodyData = {
            sender: { name: senderName, email: senderEmail },
            to: [{ email: senderEmail }],
            bcc: recipients.map(email => ({ email })),
            subject,
            textContent: text
        };

        const body = JSON.stringify(bodyData);
        const options = {
            hostname: 'api.brevo.com',
            path: '/v3/smtp/email',
            method: 'POST',
            headers: {
                'accept': 'application/json',
                'api-key': apiKey,
                'content-type': 'application/json',
                'Content-Length': Buffer.byteLength(body)
            }
        };

        return new Promise((resolve) => {
            const req = https.request(options, (res) => {
                let resData = '';
                res.on('data', chunk => resData += chunk);
                res.on('end', () => resolve({ success: res.statusCode < 300 }));
            });
            req.on('error', () => resolve({ success: false }));
            req.write(body);
            req.end();
        });
    } catch (error) {
        return { success: false };
    }
};


