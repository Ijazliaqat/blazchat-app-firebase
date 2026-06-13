import { useState, useCallback } from "react";
import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";
import { storage } from "../firebase";

/**
 * useStorage – File upload hook with real-time progress tracking.
 *
 * Uses `uploadBytesResumable` so progress events are streamed back
 * to the component.  `uploadFile` returns a Promise that resolves
 * to the final download URL once the upload is complete.
 *
 * @returns {{
 *   uploadFile:     (path: string, file: File | Blob) => Promise<string>,
 *   uploadProgress: number,
 *   uploading:      boolean,
 *   downloadURL:    string | null,
 *   error:          string | null
 * }}
 */
export function useStorage() {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [downloadURL, setDownloadURL] = useState(null);
  const [error, setError] = useState(null);

  const uploadFile = useCallback((path, file) => {
    return new Promise((resolve, reject) => {
      setUploading(true);
      setUploadProgress(0);
      setDownloadURL(null);
      setError(null);

      const storageRef = ref(storage, path);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on(
        "state_changed",
        // ---- Progress ----------------------------------------------------
        (snapshot) => {
          const progress = Math.round(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          setUploadProgress(progress);
        },
        // ---- Error -------------------------------------------------------
        (err) => {
          console.error("useStorage upload error:", err);
          setError(err.message);
          setUploading(false);
          reject(err);
        },
        // ---- Complete ----------------------------------------------------
        async () => {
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
