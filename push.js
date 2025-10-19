const webpush = require('web-push');
const express = require('express');
const router = express.Router();

const vapidKeys = {
  publicKey: 'BOEQSjdhorIf7M0jmNXkOfGcFX9kbYbsMc2gdFZ-5S7qgEWQH66C1ESBOdSfRHcXZxKb4EDAcWnbyI1x7u9gFEk',
  privateKey: 'KEEP_THIS_PRIVATE'
};

webpush.setVapidDetails(
  'mailto:admin@curatedcollection.com',
  vapidKeys.publicKey,
  vapidKeys.privateKey
);

let pushSubscriptions = [];

router.post('/subscribe', (req, res) => {
  const subscription = req.body;
  pushSubscriptions.push(subscription);
  res.status(201).json({});
});

router.post('/send', async (req, res) => {
  const { title, message } = req.body;
  
  const notificationPayload = {
    title: title || 'Curated Collection',
    body: message || 'New products available!',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png'
  };

  const promises = pushSubscriptions.map(subscription =>
    webpush.sendNotification(subscription, JSON.stringify(notificationPayload))
  );

  Promise.all(promises)
    .then(() => res.json({ message: 'Notifications sent successfully' }))
    .catch(err => res.status(500).json({ error: err.message }));
});

module.exports = router;