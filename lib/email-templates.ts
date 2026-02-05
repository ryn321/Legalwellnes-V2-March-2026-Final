export const getLeadGenEmailHtml = (name: string, email: string, phone: string, message: string) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Inquiry Received</title>
    <style>
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
            color: #333333;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            background-color: #061037;
            padding: 40px 20px;
            text-align: center;
        }
        .logo {
            max-width: 200px;
            height: auto;
        }
        .content {
            padding: 40px 30px;
        }
        .title {
            color: #061037;
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 20px;
            border-bottom: 2px solid #D4AF37;
            padding-bottom: 10px;
        }
        .field {
            margin-bottom: 20px;
        }
        .label {
            font-weight: bold;
            color: #061037;
            font-size: 14px;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 5px;
            display: block;
        }
        .value {
            font-size: 16px;
            line-height: 1.5;
            color: #555555;
            background-color: #f9f9f9;
            padding: 10px;
            border-radius: 4px;
        }
        .message-box {
            background-color: #f9f9f9;
            padding: 20px;
            border-left: 4px solid #D4AF37;
            font-style: italic;
            margin-top: 20px;
            white-space: pre-wrap;
        }
        .footer {
            background-color: #f4f4f4;
            padding: 30px 20px;
            text-align: center;
            font-size: 12px;
            color: #888888;
        }
        .footer a {
            color: #D4AF37;
            text-decoration: none;
        }
        .accent-bar {
            height: 5px;
            background: linear-gradient(90deg, #D4AF37 0%, #B5952F 100%);
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <!-- Using text-based logo fallback for better reliability if image hosting isn't set up -->
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 2px;">LEGAL <span style="color: #D4AF37;">WELLNESS</span></h1>
        </div>
        <div class="accent-bar"></div>
        <div class="content">
            <h2 class="title">New Lead Notification</h2>
            <p>You have received a new inquiry through the website contact form. Here are the details:</p>
            
            <div class="field">
                <span class="label">Name</span>
                <div class="value">${name}</div>
            </div>
            
            <div class="field">
                <span class="label">Email Address</span>
                <div class="value"><a href="mailto:${email}" style="color: #061037; text-decoration: none;">${email}</a></div>
            </div>
            
            <div class="field">
                <span class="label">Phone Number</span>
                <div class="value">${phone || 'Not provided'}</div>
            </div>
            
            <div class="field">
                <span class="label">Message</span>
                <div class="message-box">${message}</div>
            </div>
        </div>
        <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Legal Wellness. All rights reserved.</p>
            <p>
                <a href="https://www.legalwellness.co.za">Visit Website</a> | 
                <a href="mailto:info@legalwellness.co.za">Contact Support</a>
            </p>
        </div>
    </div>
</body>
</html>
    `;
};

export const getClientConfirmationEmailHtml = (name: string) => {
    return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>We've Received Your Inquiry</title>
    <style>
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f4f4f4;
            color: #333333;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            background-color: #061037;
            padding: 40px 20px;
            text-align: center;
        }
        .content {
            padding: 40px 30px;
        }
        .title {
            color: #061037;
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 20px;
            border-bottom: 2px solid #D4AF37;
            padding-bottom: 10px;
        }
        .text {
            font-size: 16px;
            line-height: 1.6;
            color: #555555;
            margin-bottom: 20px;
        }
        .footer {
            background-color: #f4f4f4;
            padding: 30px 20px;
            text-align: center;
            font-size: 12px;
            color: #888888;
        }
        .footer a {
            color: #D4AF37;
            text-decoration: none;
        }
        .accent-bar {
            height: 5px;
            background: linear-gradient(90deg, #D4AF37 0%, #B5952F 100%);
        }
        .button {
            display: inline-block;
            padding: 12px 24px;
            background-color: #061037;
            color: #ffffff !important;
            text-decoration: none;
            border-radius: 4px;
            font-weight: bold;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 style="color: #ffffff; margin: 0; font-size: 28px; letter-spacing: 2px;">LEGAL <span style="color: #D4AF37;">WELLNESS</span></h1>
        </div>
        <div class="accent-bar"></div>
        <div class="content">
            <h2 class="title">Thank You, ${name}</h2>
            <p class="text">We've received your inquiry and wanted to let you know that our team is already reviewing your details.</p>
            <p class="text">At Legal Wellness, we are committed to providing you with the highest standard of legal support and guidance. One of our consultants will be in touch with you shortly to discuss how we can best assist you.</p>
            
            <p class="text">In the meantime, feel free to explore our range of services or browse our latest insights on our website.</p>
            
            <a href="https://www.legalwellness.co.za/services" class="button">Explore Our Services</a>
        </div>
        <div class="footer">
            <p>&copy; ${new Date().getFullYear()} Legal Wellness. All rights reserved.</p>
            <p>
                <a href="https://www.legalwellness.co.za">Visit Website</a> | 
                <a href="mailto:info@legalwellness.co.za">Contact Support</a>
            </p>
        </div>
    </div>
</body>
</html>
    `;
};
