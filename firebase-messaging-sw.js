// firebase-messaging-sw.js
// This file is hosted on GitHub.

// Give the service worker access to Firebase SDK
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.22.0/firebase-messaging-compat.js');

// Initialize Firebase (MUST match your web app's firebaseConfig from Fusion_User.html)
// Replace with your actual Firebase project configuration.
const firebaseConfig = {
  apiKey: "AIzaSyBb6e3Ll6lB2VcJjf6DC0jpvKF27TIrL6c", // REPLACE with your actual API Key
  authDomain: "fusion-esport.firebaseapp.com",
  projectId: "fusion-esport",
  storageBucket: "fusion-esport.firebasestorage.app",
  messagingSenderId: "1080514710180",
  appId: "1:1080514710180:web:ab110c78e79e60c7cb7431"
};

firebase.initializeApp(firebaseConfig);

const messaging = firebase.messaging();

// Handle background notifications
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  // Customize notification here
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.icon || '/favicon.png', // Or your app icon path
    data: payload.data,
  };
  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click
self.addEventListener('notificationclick', (event) => {
  console.log('[firebase-messaging-sw.js] Notification click received.', event);
  event.notification.close();
  const clickAction = event.notification.data?.click_action || '/Fusion_User.html';
  // This logic tries to focus an existing window/tab before opening a new one.
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(windowClients => {
    let matchingClient = null;
    for (let i = 0; i < windowClients.length; i++) {
      const client = windowClients[i];
      if (client.url.includes('/Fusion_User.html')) {
        matchingClient = client;
        break;
      }
    }
    if (matchingClient) {
      return matchingClient.focus();
    } else {
      return clients.openWindow(clickAction);
    }
  }));
});
