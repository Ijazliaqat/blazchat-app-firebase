import { useState, useCallback } from "react";
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";
import { storage } from "../firebase";

export function useStorage() {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [downloadURL, setDownloadURL] = useState(null);
  const [error, setError] = useState(null);

  const uploadFile = useCallback((path, file, timeoutMs = 60000) => {
    return new Promise((resolve, reject) => {
      setUploading(true);
      setUploadProgress(0);
      setDownloadURL(null);
      setError(null);

      const storageRef = ref(storage, path);
      const uploadTask = uploadBytesResumable(storageRef, file);

      // Guard against the upload stalling forever (e.g. CORS / network /
      // bucket not provisioned). The SDK retries silently for ~10 min, so
      // we surface a failure much sooner.
      const timeoutId = setTimeout(() => {
        uploadTask.cancel();
        const err = new Error(
          "Upload timed out. Check your connection and Firebase Storage setup."
        );
        console.error("useStorage upload timeout:", err);
        setError(err.message);
        setUploading(false);
        reject(err);
      }, timeoutMs);

      uploadTask.on(
        "state_changed",
        // Progress
        (snapshot) => {
          const progress = Math.round(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          setUploadProgress(progress);
        },
        // Error
        (err) => {
          clearTimeout(timeoutId);
          console.error("useStorage upload error:", err);
          setError(err.message);
          setUploading(false);
          reject(err);
        },
        // Complete
        async () => {
          clearTimeout(timeoutId);
          try {
            const url = await getDownloadURL(uploadTask.snapshot.ref);
            setDownloadURL(url);
            setUploading(false);
            setUploadProgress(100);
            resolve(url);
          } catch (err) {
            setError(err.message);
            setUploading(false);
            reject(err);
          }
        }
      );
    });
  }, []);

  return { uploadFile, uploadProgress, uploading, downloadURL, error };
}

export default useStorage;
