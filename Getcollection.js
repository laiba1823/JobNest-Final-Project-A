const express = require('express');
const router = express.Router();
const { admin, db } = require('./Firebaseadmin'); // your Firebase admin
const fs = require('fs');
const path = require('path');

// Get collection counts
router.get('/collection-counts', async (req, res) => {
  try {
    const result = {};
    const feedbackSnapshot = await db.collection('Feedback').get();
    result.Feedback = feedbackSnapshot.size;

    const userSnapshot = await db.collection('users').get();
    result.users = userSnapshot.size;

    const collections = await db.listCollections();
    let moduleCount = 0;

    for (const col of collections) {
      const name = col.id;
      if (name !== 'Feedback' && name !== 'users') {
        const snapshot = await col.get();
        if (!snapshot.empty) moduleCount += 1;
      }
    }

    result.modules = moduleCount;
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all users
router.get('/all-users', async (req, res) => {
  try {
    const snapshot = await db.collection('users').get();
    const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all feedbacks
router.get('/all-feedbacks', async (req, res) => {
  try {
    const snapshot = await db.collection('Feedback').get();
    const feedbacks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all modules
router.get('/all-modules', async (req, res) => {
  try {
    const allModules = [];
    const collections = await db.listCollections();

    for (const col of collections) {
      const colName = col.id;
      if (colName === 'Feedback' || colName === 'users') continue;

      const snapshot = await db.collection(colName).get();
      snapshot.forEach(doc => {
        allModules.push({ id: doc.id, collection: colName, data: doc.data() });
      });
    }

    res.json(allModules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete user by ID (Firestore only)
router.delete('/delete-user/:id', async (req, res) => {
  const userId = req.params.id;

  try {
    await db.collection('users').doc(userId).delete();
    res.json({ message: 'User deleted successfully from Firestore' });
  } catch (error) {
    console.error("Delete user error:", error);
    res.status(500).json({ error: "Failed to delete user" });
  }
});

// Block/unblock user
router.put('/block-user/:id', async (req, res) => {
  const userId = req.params.id;
  const { block } = req.body;

  try {
    await db.collection('users').doc(userId).update({ isBlocked: block });
    res.json({ message: `User ${block ? "blocked" : "unblocked"} successfully` });
  } catch (error) {
    console.error("Block user error:", error);
    res.status(500).json({ error: "Failed to update block status" });
  }
});

module.exports = router;
