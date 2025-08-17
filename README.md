# Reminder Micro-Service using Emails

## Project Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone https://github.com/DipakNanecha2005/Reminder-Service.git

# Navigate into the folder
cd Reminder-Service

# Install dependencies
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory and add the following environment variables:

```ini
# Node environment
NODE_ENV=development #production

# port
PORT=5003

# Database Sync
SYNC_DB=false # true

# Gmail app-password for NodeMailer
EMAIL_ID="YOUR_EMAIL@gmail.com"
EMAIL_PASSWORD="YOUR_APP-PASSWORD"
```

> 💡 You can adjust the values as needed for your local setup.

> **Tip:** Follow the steps below to generate a Gmail App Password:
>
> 1. Go to your [Google Account Security settings](https://myaccount.google.com/security).
> 2. Enable 2-Step Verification if it's not already enabled.
> 3. After enabling it, scroll down to `sign in to Google` section and find and click on `App Passwords`.
> 4. If you're unable to find the App Passwords option:
>    1. Visit this official [Google Help Article](https://support.google.com/mail/answer/185833).
>    2. In that article, find and click the link named [`Create and manage your app passwords`](https://myaccount.google.com/apppasswords) - it will take you directly to the setup page.
> 5. Type a custom name for the app in the App name field, then click Create.
> 6. Copy the 16-character password shown and use it as `EMAIL_PASSWORD` and your email id as `EMAIL_ID` in your `.env` file
