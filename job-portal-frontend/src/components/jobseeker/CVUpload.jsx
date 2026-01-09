import React, { useState } from 'react';
import { jobSeekerAPI } from '../../services/api';

const CVUpload = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [parsedData, setParsedData] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMessage('');
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setMessage('Please select a file');
      return;
    }

    setUploading(true);
    setMessage('');

    try {
      const formData = new FormData();
      formData.append('cv', file);

      const response = await jobSeekerAPI.uploadCV(formData);
      setMessage('CV uploaded and parsed successfully!');
      setParsedData(response.data.parsed_data);
      
      // Refresh user data
      window.location.reload();
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Failed to upload CV. Please try again.'
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Upload Your CV</h2>
      
      <form onSubmit={handleUpload} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Select CV (PDF, DOC, DOCX, TXT - Max 10MB)
          </label>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.txt"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-white hover:file:bg-blue-700"
          />
        </div>

        {message && (
          <div
            className={`p-4 rounded ${
              message.includes('success')
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {message}
          </div>
        )}

        {parsedData && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold mb-2">Parsed Information:</h3>
            <div className="space-y-2 text-sm">
              {parsedData.name && <div><strong>Name:</strong> {parsedData.name}</div>}
              {parsedData.email && <div><strong>Email:</strong> {parsedData.email}</div>}
              {parsedData.phone && <div><strong>Phone:</strong> {parsedData.phone}</div>}
              {parsedData.skills && parsedData.skills.length > 0 && (
                <div>
                  <strong>Skills:</strong> {parsedData.skills.join(', ')}
                </div>
              )}
              {parsedData.experience && (
                <div>
                  <strong>Experience:</strong> {parsedData.experience.substring(0, 200)}...
                </div>
              )}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={uploading || !file}
          className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-md disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {uploading ? 'Uploading...' : 'Upload CV'}
        </button>
      </form>
    </div>
  );
};

export default CVUpload;