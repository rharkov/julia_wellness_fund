const admin = require('firebase-admin');
const { Parser } = require('json2csv');
const fs = require('fs');

// Initialize Firebase Admin SDK
// IMPORTANT: Make sure you have the serviceAccountKey.json file in the root of your project
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function exportLeads() {
  try {
    const leadsSnapshot = await db.collection('leads').get();
    const leads = [];
    leadsSnapshot.forEach(doc => {
      leads.push(doc.data());
    });

    if (leads.length === 0) {
      console.log('No leads found.');
      return;
    }

    const fields = ['name', 'email', 'interest', 'message', 'createdAt'];
    const opts = { fields };
    const parser = new Parser(opts);
    const csv = parser.parse(leads);

    fs.writeFileSync('leads.csv', csv);
    console.log('Leads successfully exported to leads.csv');
  } catch (error) {
    console.error('Error exporting leads:', error);
  }
}

exportLeads();
