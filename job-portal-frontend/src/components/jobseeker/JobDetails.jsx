import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { jobSeekerAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';

const JobDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      const response = await jobSeekerAPI.getRecommendedJobs();
      const foundJob = response.data.jobs?.find((item) => item.job.id === parseInt(id));
      if (foundJob) {
        setJob(foundJob);
      }
    } catch (error) {
      console.error('Error fetching job:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    if (!user?.job_seeker?.cv_path) {
      setMessage('Please upload your CV first before applying.');
      return;
    }

    setApplying(true);
    setMessage('');

    try {
      await jobSeekerAPI.applyForJob(id);
      setMessage('Application submitted successfully!');
      setTimeout(() => {
        navigate('/jobseeker/dashboard');
      }, 2000);
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Failed to apply. Please try again.'
      );
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Job not found</h2>
          <button
            onClick={() => navigate('/jobseeker/dashboard')}
            className="text-primary hover:underline"
          >
            Go back to dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate('/jobseeker/dashboard')}
          className="text-primary hover:underline mb-4"
        >
          ← Back to Dashboard
        </button>

        <div className="bg-white rounded-lg shadow p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {job.job.title}
              </h1>
              <p className="text-xl text-gray-600">
                {job.job.employer?.company_name || 'Company'}
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-green-600">
                {job.match_score?.toFixed(0)}%
              </div>
              <div className="text-sm text-gray-500">Match Score</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-600">
            <div>📍 {job.job.location}</div>
            <div>💼 {job.job.job_type}</div>
            {job.job.salary_min && job.job.salary_max && (
              <div>
                💰 ${job.job.salary_min.toLocaleString()} - ${job.job.salary_max.toLocaleString()}
              </div>
            )}
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Job Description</h2>
            <p className="text-gray-700 whitespace-pre-wrap">
              {job.job.description}
            </p>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-3">Required Skills</h2>
            <div className="flex flex-wrap gap-2">
              {job.job.required_skills?.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {user?.job_seeker && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-3">Your Skills</h2>
              <div className="flex flex-wrap gap-2">
                {user.job_seeker.skills?.map((skill, idx) => {
                  const isMatched = job.job.required_skills
                    ?.map((s) => s.toLowerCase())
                    .includes(skill.toLowerCase());
                  return (
                    <span
                      key={idx}
                      className={`px-3 py-1 rounded-full text-sm ${
                        isMatched
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {skill} {isMatched && '✓'}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {message && (
            <div
              className={`mb-4 p-4 rounded ${
                message.includes('success')
                  ? 'bg-green-100 text-green-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {message}
            </div>
          )}

          <button
            onClick={handleApply}
            disabled={applying}
            className="w-full bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {applying ? 'Applying...' : 'Apply for this Job'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;