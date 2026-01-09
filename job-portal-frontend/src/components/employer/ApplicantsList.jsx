import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { employerAPI } from '../../services/api';

const ApplicantsList = () => {
  const { id } = useParams();
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchApplicants();
    }
  }, [id]);

  const fetchApplicants = async () => {
    try {
      const response = await employerAPI.getApplicants(id);
      setApplicants(response.data.applicants || []);
    } catch (error) {
      console.error('Error fetching applicants:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800',
      reviewed: 'bg-blue-100 text-blue-800',
      shortlisted: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800',
      accepted: 'bg-green-100 text-green-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold mb-6">Applicants for Job</h1>
        <div className="bg-white rounded-lg shadow p-6">
          {applicants.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              No applicants yet for this job.
            </div>
          ) : (
            <div className="space-y-4">
              {applicants.map((item) => {
                const app = item.application;
                const candidate = app.job_seeker;
                const user = candidate?.user;

                return (
                  <div
                    key={app.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {user?.name || 'Unknown'}
                          </h3>
                          <span
                            className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                              app.status
                            )}`}
                          >
                            {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                          </span>
                        </div>
                        <p className="text-gray-600">{user?.email}</p>
                        {candidate?.skills && candidate.skills.length > 0 && (
                          <div className="mt-3">
                            <p className="text-sm font-medium text-gray-700 mb-2">Skills:</p>
                            <div className="flex flex-wrap gap-2">
                              {candidate.skills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                        {candidate?.experience && (
                          <div className="mt-3">
                            <p className="text-sm font-medium text-gray-700 mb-1">Experience:</p>
                            <p className="text-sm text-gray-600 line-clamp-2">
                              {candidate.experience.substring(0, 200)}...
                            </p>
                          </div>
                        )}
                        <p className="text-sm text-gray-500 mt-3">
                          Applied on: {new Date(app.applied_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="ml-6 text-right">
                        <div className="mb-4">
                          <span className="text-3xl font-bold text-green-600">
                            {item.match_score?.toFixed(0)}%
                          </span>
                          <div className="text-xs text-gray-500">AI Match Score</div>
                        </div>
                        {candidate?.cv_path && (
                          <a
                            href={`http://localhost:8000/storage/${candidate.cv_path}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm mb-2"
                          >
                            View CV
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApplicantsList;