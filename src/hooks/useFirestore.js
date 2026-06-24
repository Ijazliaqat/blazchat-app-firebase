import { useState, useCallback } from "react";
import {
  collection,
  doc,
  addDoc,
  getDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase";

export function useFirestore() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Add
  const addDocument = useCallback(async (collectionPath, data) => {
    setLoading(true);
    setError(null);
    try {
      const colRef = collection(db, collectionPath);
      const docRef = await addDoc(colRef, data);
      return docRef;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Get
  const getDocument = useCallback(async (collectionPath, id) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = doc(db, collectionPath, id);
      const snapshot = await getDoc(docRef);
      if (snapshot.exists()) {
        return { id: snapshot.id, ...snapshot.data() };
      }
      return null;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Update
  const updateDocument = useCallback(async (collectionPath, id, data) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = doc(db, collectionPath, id);
      await updateDoc(docRef, data);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // Delete
  const deleteDocument = useCallback(async (collectionPath, id) => {
    setLoading(true);
    setError(null);
    try {
      const docRef = doc(db, collectionPath, id);
      await deleteDoc(docRef);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { addDocument, getDocument, updateDocument, deleteDocument, loading, error };
}

export default useFirestore;
