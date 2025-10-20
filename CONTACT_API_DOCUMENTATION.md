# Contact Form API Documentation

## 📧 Contact Form Endpoint

The contact form endpoint allows visitors to submit inquiries through your website contact form. It includes email notifications, auto-replies, validation, and logging.

### Endpoint Details

**URL:** `https://littlebeedaycare.co.za/api/contact/submit`  
**Method:** `POST`  
**Content-Type:** `application/json`

### Request Format

```json
{
  "name": "Sarah Johnson",
  "email": "sarah@example.com", 
  "phone": "065 999 2663",
  "childAge": "2-3 years",
  "message": "Hi! I'm interested in enrolling my 2-year-old daughter..."
}
```

### Field Validation

| Field | Required | Type | Validation |
|-------|----------|------|------------|
| `name` | ✅ Yes | string | 2-100 characters |
| `email` | ✅ Yes | string | Valid email format |
| `phone` | ✅ Yes | string | No specific format required |
| `message` | ✅ Yes | string | 10-2000 characters |
| `childAge` | ❌ No | string | Optional, from dropdown |

### Success Response (200)

```json
{
  "success": true,
  "message": "Contact form submitted successfully! We'll get back to you soon.",
  "data": {
    "submitted_at": "2025-08-26 20:22:58",
    "confirmation": "Thank you for your message, Sarah Johnson! We typically respond within 24 hours during business hours.",
    "admin_notified": true,
    "auto_reply_sent": true
  }
}
```

### Error Responses

#### Missing Required Fields (400)
```json
{
  "success": false,
  "error": "Missing required fields: phone, message"
}
```

#### Invalid Email (400)
```json
{
  "success": false,
  "error": "Invalid email format"
}
```

#### Field Length Validation (400)
```json
{
  "success": false,
  "error": "Name must be between 2 and 100 characters"
}
```

#### Server Error (500)
```json
{
  "success": false,
  "error": "Failed to process contact form: [error details]"
}
```

## ✨ Features

### 📧 Dual Email System
1. **Admin Notification** - Sent to admin email with full contact details
2. **Auto-Reply** - Sent to user confirming message receipt

### 🎨 HTML Email Templates
- Beautiful responsive email templates
- Little Bee Daycare branding
- Gradient colors matching your website
- Emojis for friendly communication

### 🛡️ Security & Validation
- Input sanitization (strip HTML tags)
- Email format validation
- Field length limits
- Rate limiting (3 submissions per email per hour)
- CORS headers for frontend integration

### 📊 Logging & Tracking
- All submissions logged to `logs/contact-submissions.log`
- Includes timestamp, contact details, IP address, user agent
- Email delivery status tracking

## 🔧 Configuration

### Email Settings
Configure these in `config/email.php` or environment variables:

```php
// Email configuration
$smtp_host = $_ENV['SMTP_HOST'] ?? 'smtp.gmail.com';
$smtp_username = $_ENV['SMTP_USERNAME'] ?? '';
$smtp_password = $_ENV['SMTP_PASSWORD'] ?? '';
$admin_email = $_ENV['ADMIN_EMAIL'] ?? 'admin@littlebeedaycare.co.za';
```

### Environment Variables
- `SMTP_HOST` - Your SMTP server
- `SMTP_USERNAME` - SMTP username  
- `SMTP_PASSWORD` - SMTP password
- `ADMIN_EMAIL` - Where contact forms are sent
- `FROM_EMAIL` - From address for emails

## 🚀 Frontend Integration

### React/JavaScript Example

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await fetch('https://new.littlebeedaycare.co.za/api/contact/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        childAge: formData.childAge,
        message: formData.message
      })
    });
    
    const result = await response.json();
    
    if (result.success) {
      alert(result.data.confirmation);
      // Reset form
    } else {
      alert('Error: ' + result.error);
    }
  } catch (error) {
    alert('Network error: ' + error.message);
  }
};
```

### cURL Example
```bash
curl -X POST "https://new.littlebeedaycare.co.za/api/contact/submit" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Sarah Johnson",
    "email": "sarah@example.com",
    "phone": "065 999 2663",
    "childAge": "2-3 years",
    "message": "Interested in daycare programs for my toddler."
  }'
```

## 📝 Email Templates

### Admin Notification Email
- 🐝 Little Bee branding header
- 📊 Formatted contact details
- 🧒 Child age group
- 💭 Full message content
- ⏰ Submission timestamp

### Auto-Reply Email  
- 🐝 Personalized greeting
- ⚡ Response time expectations
- 🌟 Helpful website navigation tips
- 📞 Direct contact information
- 🍯 Friendly Little Bee messaging

## 🔍 Testing

The endpoint has been tested with:
- ✅ Valid complete submissions
- ✅ Missing required fields
- ✅ Invalid email formats
- ✅ Field length validation
- ✅ Email delivery simulation

## 📂 File Structure

```
api/
├── handlers/
│   └── contact.php          # Main contact handler
├── config/
│   └── email.php           # Email service & templates
├── logs/
│   ├── contact-submissions.log  # Contact form logs
│   └── emails.log          # Email delivery logs (dev mode)
└── contact-form-integration.js  # Frontend integration example
```

## 🎯 Next Steps

1. **Configure SMTP**: Set up your email server credentials
2. **Update Admin Email**: Change `admin@littlebeedaycare.co.za` to your email
3. **Test Email Delivery**: Send test submissions to verify emails work
4. **Integrate Frontend**: Add the JavaScript code to your contact form
5. **Monitor Logs**: Check `logs/` directory for submissions and issues

## 🐛 Troubleshooting

### Email Not Sending
- Check SMTP credentials in environment variables
- Verify email server allows your IP
- Check `logs/emails.log` for detailed email logs

### Form Validation Errors
- Ensure all required fields are included
- Check field length limits
- Validate email format on frontend

### CORS Issues
- API includes CORS headers for cross-origin requests
- Verify your domain is allowed to make requests

---

**🐝 Your Little Bee Daycare contact form is now ready to receive inquiries!** 

The system will automatically:
- Validate and sanitize all inputs
- Send professional email notifications
- Provide friendly auto-replies
- Log all submissions for your records
- Handle errors gracefully
