import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import CompanyProfile from './CompanyProfile';
import JobPosting from './JobPosting';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('jobs');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Employer Dashboard
        </h1>

        {user?.employer && !user.employer.approved && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-6">
            Your company profile is pending approval. You can update your profile, but you won't be able to post jobs until approved.
          </div>
        )}

        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('jobs')}
              className={`${
                activeTab === 'jobs'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              My Jobs
            </button>
            <button
              onClick={() => setActiveTab('post')}
              className={`${
                activeTab === 'post'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Post New Job
            </button>
            <button
              onClick={() => setActiveTab('profile')}
              className={`${
                activeTab === 'profile'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Company Profile
            </button>
          </nav>
        </div>

        <div className="mt-8">
          {activeTab === 'jobs' && <JobPosting />}
          {activeTab === 'post' && <JobPosting mode="create" />}
          {activeTab === 'profile' && <CompanyProfile />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;