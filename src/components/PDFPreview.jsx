import { useState, useEffect, useRef, useCallback } from 'react';
import API from '../services/api';
import useAuthStore from '../store/authStore';

// Simple in-memory cache for this SPA session
const previewCache = new Map(); // key: userId, value: dataURL

export function invalidatePDFPreview(userId) {
  if (userId) previewCache.delete(userId);
}

const PDFPreview = ({ className = "" }) => {
  const [imageUrl, setImageUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const canvasRef = useRef(null);
  const authUser = useAuthStore((s) => s.user);

  const fetchAndRenderPDF = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Use cached preview if present for this session
      const cacheKey = authUser?._id;
      if (cacheKey && previewCache.has(cacheKey)) {
        setImageUrl(previewCache.get(cacheKey));
        setLoading(false);
        return;
      }

      const pdfjsLib = await import('pdfjs-dist');
      pdfjsLib.GlobalWorkerOptions.workerSrc =
        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

      const response = await API.get('/viewresume', { responseType: 'arraybuffer' });

      const loadingTask = pdfjsLib.getDocument({ data: response.data });
      const pdf = await loadingTask.promise;

      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 1.5 });

      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      canvas.height = viewport.height;
      canvas.width = viewport.width;

      await page.render({ canvasContext: context, viewport }).promise;

      const imgDataUrl = canvas.toDataURL('image/png');
      setImageUrl(imgDataUrl);
      if (cacheKey) previewCache.set(cacheKey, imgDataUrl);
    } catch (err) {
      console.error('Error rendering PDF:', err);
      setError(err.message || 'Failed to load PDF preview');
    } finally {
      setLoading(false);
    }
  }, [authUser?._id]);

  useEffect(() => {
    fetchAndRenderPDF();
    return () => {
      if (imageUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [fetchAndRenderPDF, imageUrl]);

  if (loading) {
    return (
      <div className={`flex items-center justify-center bg-gray-100 rounded-lg ${className || "min-h-[200px]"}`}>
        <div className="w-3/5 h-[60%] bg-gray-300 rounded-lg animate-pulse" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-5 text-center bg-red-50 rounded-lg text-red-700">
        <p>Error: {error}</p>
        <button
          onClick={fetchAndRenderPDF}
          className="mt-3 px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className={`max-w-full flex justify-center bg-gray-100 rounded-lg p-3 ${className}`}>
      <canvas ref={canvasRef} className="hidden" />
      {imageUrl && (
        <img
          src={imageUrl}
          alt="Resume Preview"
          className="h-full max-h-full w-auto rounded-md bg-white shadow"
        />
      )}
    </div>
  );
};

export default PDFPreview;
