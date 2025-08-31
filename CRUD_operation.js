import React, { useEffect } from 'react';
import { View, Text, Button, StyleSheet, ScrollView } from 'react-native';
import { db } from './firebase.config';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore';
  // ➕ Add User
  export const addUser = async (data) => {
    try {
      await addDoc(collection(db, 'users'), data

      )
      console.log('User added!');
    } catch (error) {
      console.error('Error adding user: ', error);
    }
  }
  // 📥 Fetch Users
 export const fetchUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'users'));
      querySnapshot.forEach((doc) => {
        console.log(doc.id, ' => ', doc.data());
      });
    } catch (error) {
      console.error('Error fetching users: ', error);
    }
  };

  // 🔄 Update User
  export const updateUser = async (userId) => {
    try {
      const userRef = doc(db, 'users', userId);
      await updateDoc(userRef, {
        age: 35, // Update user age
      });
      console.log('User updated!');
    } catch (error) {
      console.error('Error updating user: ', error);
    }
  };

  // ❌ Delete User
  export const deleteUser = async (userId) => {
    try {
      await deleteDoc(doc(db, 'users', userId));
      console.log('User deleted!');
    } catch (error) {
      console.error('Error deleting user: ', error);
    }
  };