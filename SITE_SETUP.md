# Running the App on Another Wix Site

## Quick Setup

### Option 1: Using Wix CLI (Recommended)

1. **Start the dev server and select your site:**
   ```bash
   npm run dev
   ```
   The CLI will prompt you to select a site if you haven't set one yet.

2. **Or explicitly set the site using:**
   ```bash
   wix app dev --site <YOUR_SITE_ID>
   ```

### Option 2: Manual Configuration

1. **Get your new site ID:**
   - Go to your Wix site dashboard
   - The site ID is in the URL or can be found in the Wix Dev Center

2. **Update `.wix/app.config.json`:**
   ```json
   {
     "siteId": "YOUR_NEW_SITE_ID",
     "devArmTag": "1294be2a4d724fefa1aa9bd43fe1eeef",
     "devSiteOverrideId": "YOUR_NEW_SITE_ID"
   }
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

## Important Notes

- The `appId` in `wix.config.json` (c7f34c18-8148-42ba-9083-86b314835c91) identifies your app and should remain the same
- The `siteId` in `.wix/app.config.json` identifies which site you're developing against
- Make sure the app is installed on the target site before running
- The app will automatically detect the site context when running

## Installing the App on a New Site

If the app isn't installed on the new site yet:

1. Go to the Wix Dev Center
2. Navigate to your app
3. Install it on the target site
4. Then follow the setup steps above

