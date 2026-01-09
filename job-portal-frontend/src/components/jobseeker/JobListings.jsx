import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { jobSeekerAPI } from '../../services/api';

const JobListings = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await jobSeekerAPI.getRecommendedJobs();
      setJobs(response.data.jobs || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-4">Recommended Jobs</h2>
      {jobs.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
          No recommended jobs found. Upload your CV to get personalized job recommendations!
        </div>
      ) : (
        jobs.map((item) => (
          <div key={item.job.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900">
                  {item.job.title}
                </h3>
                <p className="text-gray-600 mt-1">
                  {item.job.employer?.company_name || 'Company'}
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  📍 {item.job.location} | 💼 {item.job.job_type}
                </p>
                {item.job.salary_min && item.job.salary_max && (
                  <p className="text-gray-500 text-sm">
                    💰 ${item.job.salary_min.toLocaleString()} - ${item.job.salary_max.toLocaleString()}
                  </p>
                )}
                <p className="text-gray-700 mt-3 line-clamp-2">
                  {item.job.description.substring(0, 200)}...
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.job.required_skills?.slice(0, 5).map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="ml-6 text-right">
                <div className="mb-2">
                  <span className="text-2xl font-bold text-green-600">
                    {item.match_score?.toFixed(0)}%
                  </span>
                  <div className="text-xs text-gray-500">Match Score</div>
                </div>
                <Link
                  to={`/jobseeker/jobs/${item.job.id}`}
                  className="inline-block bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default JobListings;