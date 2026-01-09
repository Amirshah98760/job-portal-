import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import CVUpload from './CVUpload';
import JobListings from './JobListings';
import Applications from './Applications';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Welcome, {user?.name}
        </h1>

        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('overview')}
              className={`${
                activeTab === 'overview'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('cv')}
              className={`${
                activeTab === 'cv'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              CV Upload
            </button>
            <button
              onClick={() => setActiveTab('jobs')}
              className={`${
                activeTab === 'jobs'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              Recommended Jobs
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`${
                activeTab === 'applications'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
            >
              My Applications
            </button>
          </nav>
        </div>

        <div className="mt-8">
          {activeTab === 'overview' && (
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">Profile Overview</h2>
              <div className="space-y-4">
                <div>
                  <span className="text-gray-600">Email:</span> {user?.email}
                </div>
                <div>
                  <span className="text-gray-600">Role:</span>{' '}
                  {user?.role === 'job_seeker' ? 'Job Seeker' : user?.role}
                </div>
                {user?.job_seeker && (
                  <>
                    <div>
                      <span className="text-gray-600">Skills:</span>{' '}
                      {user.job_seeker.skills?.length > 0
                        ? user.job_seeker.skills.join(', ')
                        : 'No skills added yet'}
                    </div>
                    <div>
                      <span className="text-gray-600">CV Status:</span>{' '}
                      {user.job_seeker.cv_path
                        ? '✓ CV Uploaded'
                        : 'No CV uploaded'}
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
          {activeTab === 'cv' && <CVUpload />}
          {activeTab === 'jobs' && <JobListings />}
          {activeTab === 'applications' && <Applications />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;