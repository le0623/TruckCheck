# TruckCheck - Driver Safety & Compliance System

A mobile-friendly web application for truck drivers to complete daily safety checklists and report accidents. Built with React, TypeScript, Tailwind CSS, and Firebase.

## Features

### Driver Interface
- **QR Code Access**: Drivers scan a QR code to access the system instantly
- **Daily Checklist**: Comprehensive pre-trip inspection checklist with categories
- **Accident Reporting**: Digital accident report form with photo uploads
- **Offline Support**: Works without internet connection, syncs when back online
- **GPS Location**: Automatic location tracking for submissions
- **Mobile Optimized**: Designed for smartphone use with touch-friendly interface

### Admin Dashboard
- **Real-time Monitoring**: View all submissions in real-time
- **Search & Filter**: Find submissions by driver, truck, or date
- **Export Data**: Download reports in CSV format
- **Photo Management**: View and manage uploaded accident photos
- **Analytics**: Dashboard statistics and completion rates

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Backend**: Firebase (Firestore, Storage, Auth)
- **State Management**: React Context + Hooks
- **Forms**: React Hook Form with validation
- **File Upload**: React Dropzone
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Firebase project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TruckCheck
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Firestore Database, Storage, and Authentication
   - Copy your Firebase config to `src/contexts/FirebaseContext.tsx`

4. **Update Firebase Configuration**
   ```typescript
   // src/contexts/FirebaseContext.tsx
   const firebaseConfig = {
     apiKey: "your-api-key",
     authDomain: "your-project.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "123456789",
     appId: "your-app-id"
   };
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## Firebase Setup

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow admin users to read/write all data
    match /{document=**} {
      allow read, write: if request.auth != null && 
        request.auth.token.email in ['admin@company.com'];
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /accident-photos/{allPaths=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## QR Code Setup

1. **Generate QR Code**: Create a QR code pointing to your deployed app URL
2. **Print & Distribute**: Print QR codes and place them in each truck
3. **Single QR Code**: One QR code works for all trucks - drivers enter their info

## Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables for Firebase config
3. Deploy automatically on push to main branch

### Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Configure environment variables

### Firebase Hosting
1. Install Firebase CLI: `npm install -g firebase-tools`
2. Initialize: `firebase init hosting`
3. Build and deploy: `npm run build && firebase deploy`

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=your-app-id
```

## Project Structure

```
src/
├── components/          # React components
│   ├── DriverInterface.tsx
│   ├── ChecklistForm.tsx
│   ├── AccidentReportForm.tsx
│   ├── AdminDashboard.tsx
│   └── AdminLogin.tsx
├── contexts/           # React contexts
│   └── FirebaseContext.tsx
├── services/           # Firebase services
│   └── firebaseService.ts
├── types/              # TypeScript types
│   └── index.ts
├── data/               # Static data
│   └── checklistItems.ts
└── main.tsx           # App entry point
```

## Customization

### Checklist Items
Edit `src/data/checklistItems.ts` to modify the checklist:

```typescript
export const defaultChecklistItems: ChecklistItem[] = [
  {
    id: 'custom-item',
    text: 'Your custom checklist item',
    category: 'Custom Category',
    required: true
  }
];
```

### Styling
- Colors: Modify `tailwind.config.js`
- Components: Update `src/index.css` for custom styles

### Admin Users
Add admin users in Firebase Authentication or modify the auth logic in `FirebaseContext.tsx`.

## Offline Support

The app automatically:
- Saves submissions to localStorage when offline
- Syncs data when connection is restored
- Shows offline status indicators

## Security Features

- Admin-only access to dashboard
- Firebase Security Rules
- Input validation and sanitization
- Secure file uploads with size limits

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Mobile Support

- iOS Safari 14+
- Android Chrome 90+
- Responsive design for all screen sizes
- Touch-optimized interface

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## Roadmap

- [ ] Multi-language support
- [ ] Push notifications
- [ ] Advanced analytics
- [ ] Integration with ELD systems
- [ ] Mobile app versions
- [ ] API for third-party integrations 