# TruckCheck Deployment Guide

This guide will walk you through deploying the TruckCheck application to production.

## Prerequisites

- Node.js 18+ installed
- Firebase project created
- Domain name (optional but recommended)

## Step 1: Firebase Project Setup

### 1.1 Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name: `truckcheck-[your-company]`
4. Enable Google Analytics (optional)
5. Click "Create project"

### 1.2 Enable Services
1. **Firestore Database**
   - Go to Firestore Database
   - Click "Create database"
   - Choose "Start in test mode" (we'll secure it later)
   - Select a location close to your users

2. **Storage**
   - Go to Storage
   - Click "Get started"
   - Choose "Start in test mode"
   - Select the same location as Firestore

3. **Authentication**
   - Go to Authentication
   - Click "Get started"
   - Enable Email/Password authentication
   - Add admin users (e.g., admin@yourcompany.com)

### 1.3 Get Firebase Config
1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Add app" → Web
4. Register app with name "TruckCheck"
5. Copy the config object

## Step 2: Environment Configuration

### 2.1 Create Environment File
```bash
cp env.example .env
```

### 2.2 Update Environment Variables
Edit `.env` with your Firebase config:
```env
VITE_FIREBASE_API_KEY=your-actual-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id
```

## Step 3: Security Rules Setup

### 3.1 Deploy Firestore Rules
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in project
firebase init firestore

# Deploy rules
firebase deploy --only firestore:rules
```

### 3.2 Deploy Storage Rules
```bash
firebase init storage
firebase deploy --only storage
```

## Step 4: Build and Deploy

### Option A: Firebase Hosting (Recommended)

1. **Initialize Firebase Hosting**
   ```bash
   firebase init hosting
   # Choose "Use an existing project"
   # Public directory: dist
   # Configure as single-page app: Yes
   # Set up automatic builds: No
   ```

2. **Build the Application**
   ```bash
   npm run build
   ```

3. **Deploy to Firebase**
   ```bash
   firebase deploy --only hosting
   ```

4. **Your app will be available at:**
   ```
   https://your-project-id.web.app
   ```

### Option B: Vercel Deployment

1. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Import your GitHub repository
   - Set environment variables in Vercel dashboard

2. **Deploy**
   - Vercel will automatically build and deploy
   - Your app will be available at the provided URL

### Option C: Netlify Deployment

1. **Build the Application**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**
   - Go to [Netlify](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your GitHub repository

## Step 5: QR Code Setup

### 5.1 Generate QR Code
1. Go to a QR code generator (e.g., [QR Code Generator](https://www.qr-code-generator.com/))
2. Enter your app URL: `https://your-project-id.web.app`
3. Download the QR code image

### 5.2 Print and Distribute
1. Print QR codes (recommended size: 4x4 inches)
2. Laminate for durability
3. Place in each truck cab
4. Consider placing multiple copies in different locations

## Step 6: Admin Access Setup

### 6.1 Create Admin Users
1. Go to Firebase Console → Authentication
2. Click "Add user"
3. Add admin email: `admin@yourcompany.com`
4. Set a strong password
5. Send password reset email

### 6.2 Access Admin Dashboard
1. Go to your app URL
2. Navigate to `/admin`
3. Login with admin credentials
4. You should see the admin dashboard

## Step 7: Testing

### 7.1 Test Driver Interface
1. Scan QR code with phone
2. Enter driver name and license plate
3. Complete checklist
4. Submit form
5. Verify data appears in admin dashboard

### 7.2 Test Accident Reporting
1. Access accident report form
2. Fill out form with test data
3. Upload test photos
4. Submit report
5. Verify in admin dashboard

### 7.3 Test Offline Functionality
1. Turn off phone internet
2. Complete checklist
3. Turn internet back on
4. Verify data syncs

## Step 8: Production Security

### 8.1 Update Firestore Rules
Replace the test rules with production rules:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow admin users to read/write all data
    match /{document=**} {
      allow read, write: if request.auth != null && 
        request.auth.token.email in ['admin@yourcompany.com'];
    }
    
    // Allow drivers to write checklists and accidents
    match /checklists/{document} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
    
    match /accidents/{document} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
  }
}
```

### 8.2 Update Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /accident-photos/{allPaths=**} {
      allow read, write: if true;
    }
    
    match /{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## Step 9: Monitoring and Maintenance

### 9.1 Set Up Monitoring
1. Enable Firebase Analytics
2. Set up error reporting
3. Monitor usage in Firebase Console

### 9.2 Regular Maintenance
1. Review admin dashboard weekly
2. Check for offline data sync issues
3. Monitor storage usage
4. Update checklist items as needed

## Troubleshooting

### Common Issues

1. **Build Fails**
   - Ensure Node.js 18+ is installed
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`

2. **Firebase Connection Issues**
   - Verify environment variables are correct
   - Check Firebase project settings
   - Ensure services are enabled

3. **QR Code Not Working**
   - Verify URL is correct
   - Test QR code with different scanners
   - Ensure URL is accessible from mobile devices

4. **Admin Login Fails**
   - Verify admin user exists in Firebase Auth
   - Check email/password
   - Ensure user has proper permissions

### Support

For additional support:
- Check Firebase documentation
- Review browser console for errors
- Contact development team

## Cost Estimation

### Firebase Costs (Monthly)
- **Firestore**: ~$0.18 per 100K reads, $0.18 per 100K writes
- **Storage**: ~$0.026 per GB
- **Hosting**: Free tier (10GB storage, 360MB/day transfer)

### Estimated Monthly Cost
- 100 drivers, 2 submissions/day: ~$5-10/month
- 500 drivers, 2 submissions/day: ~$20-30/month

## Next Steps

1. **Customization**
   - Modify checklist items in `src/data/checklistItems.ts`
   - Update company branding
   - Add custom fields to forms

2. **Advanced Features**
   - Implement push notifications
   - Add multi-language support
   - Integrate with existing systems

3. **Scaling**
   - Monitor usage patterns
   - Optimize queries
   - Consider premium Firebase plans 