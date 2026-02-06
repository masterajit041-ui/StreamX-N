import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const S3Buckets = () => {
  const { userRole } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    setUploadStatus('');

    // Simulate upload delay (replace with real Telegram bot upload later)
    await new Promise(resolve => setTimeout(resolve, 1800));

    setUploadStatus(`File "${file.name}" uploaded to telegram-bucket-01 (mock)`);
    setUploading(false);
    setFile(null);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">S3 Buckets (Decentralized Storage)</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold mb-2">telegram-bucket-01</h3>
          <p className="text-3xl font-black text-[#EA580C]">12.4 GB</p>
          <p className="text-sm text-gray-400">Used • 47 objects</p>
        </div>

        <div className="bg-[#0F1320] p-6 rounded-xl border border-gray-800">
          <h3 className="text-xl font-semibold mb-2">public-media-bucket</h3>
          <p className="text-3xl font-black text-green-400">∞ GB</p>
          <p className="text-sm text-gray-400">Public • CDN enabled</p>
        </div>
      </div>

      <div className="bg-[#0F1320] p-8 rounded-xl border border-gray-800 mb-10">
        <h2 className="text-2xl font-bold mb-6">Upload File</h2>
        
        <div className="mb-6">
          <label className="block mb-2 text-gray-300">Select file</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="w-full p-3 bg-[#1A1F2E] rounded border border-gray-700 text-white file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-[#EA580C] file:text-black hover:file:bg-[#C2410C] file:cursor-pointer"
          />
        </div>

        {file && (
          <div className="mb-6 p-4 bg-[#1A1F2E] rounded border border-gray-700">
            Selected: <strong>{file.name}</strong> ({(file.size / 1024 / 1024).toFixed(2)} MB)
          </div>
        )}

        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className={`px-10 py-4 rounded font-bold transition ${
            !file || uploading
              ? 'bg-gray-700 cursor-not-allowed'
              : 'bg-[#EA580C] hover:bg-[#C2410C] text-black'
          }`}
        >
          {uploading ? 'Uploading to Telegram node...' : 'Upload to Bucket'}
        </button>

        {uploadStatus && (
          <p className="mt-4 text-green-400">{uploadStatus}</p>
        )}
      </div>

      <div className="p-6 bg-[#0F1320] rounded-xl border border-gray-800">
        <h2 className="text-xl font-semibold mb-4">Telegram / Termux Integration Note</h2>
        <p className="text-gray-300 mb-4">
          Future: Files will be sent to your Telegram bot → Termux node saves to local storage or distributed across nodes.
        </p>
        <ul className="list-disc pl-6 text-gray-400 space-y-2">
          <li>Bot receives file → forwards to registered Termux device</li>
          <li>Termux script splits/chunks large files if needed</li>
          <li>Metadata stored in Firestore for listing</li>
          <li>Download via signed Telegram file links or direct node fetch</li>
        </ul>
      </div>
    </div>
  );
};

export default S3Buckets;