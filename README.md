# Hotel Suites Booking App

### Welcome to the Suite Booking Application! This application allows users to browse, favorite, and book various suites, including Superior, Double, Family, and Single suites. It includes user authentication, favorite management, and a responsive design to ensure a seamless user experience.

## Features

#### User Authentication: Sign up, sign in, and sign out functionalities.
#### Suite Browsing: View different suite types including Superior, Double, Family, and Single suites.
#### Favorites: Add suites to your favorites and view them on the Favorites page.
#### Booking: Reserve suites based on availability.
#### Responsive Design: Ensures a good user experience across different devices.

## Technologies Used 

#### React.js
#### Firebase
#### Firestore
#### FireCMS
#### PayPal
#### Figma Desktop-Design: https://www.figma.com/design/2BDzuOLxafkVuysbWoi7Xi/Untitled?node-id=0-1&t=Ajn8zqYDynmnbLi0-1
#### Figma Mobile- Design: https://www.figma.com/design/XK5FGIcuTgMxH5eeGSKdKa/Untitled?t=lq6EGGOb2rMml5Dz-1

## Setup and Installation
1. Clone the Repository:
```bash
  git clone https://github.com/AMOTau/hotel-app.git
```
2. Navigate to the project directory
```bash
 cd hotel-app
```
3. Switch to the dev branch:
```bash
  git checkout dev
```
### Install Dependencies
```bash
 npm install
```

### Firebase Configuration

#### Create a Firebase project at Firebase Console.
#### Replace the Firebase configuration in src/firebase/firebase.jsx with your project's configuration.

##### Create a .env file on the root of the project then add the following with your own credentials:
```bash
  VITE_FIREBASE_API_KEY="your_api_key"
VITE_FIREBASE_AUTH_DOMAIN="ypur_domain"
VITE_FIREBASE_PROJECT_ID="your_project_id"
VITE_FIREBASE_STORAGE_BUCKET="your_bucket"
VITE_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
VITE_FIREBASE_APP_ID="your_app_id"
VITE_FIREBASE_MEASUREMENT_ID="your_measurement_id"
```

### Run the Application
```bash
 npm run dev
```

