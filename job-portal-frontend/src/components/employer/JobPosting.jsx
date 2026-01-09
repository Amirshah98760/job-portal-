import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { employerAPI } from '../../services/api';

const JobPosting = ({ mode = 'list' }) => {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(mode === 'create');
  const [editingJob, setEditingJob] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    required_skills: '',
    location: '',
    job_type: 'full-time',
    salary_min: '',
    salary_max: '',
    status: 'active',
  });
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (mode === 'list') {
      fetchJobs();
    }
  }, [mode]);

  const fetchJobs = async () => {
    try {
      const response = await employerAPI.getJobs();
      setJobs(response.data.jobs || []);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSkillChange = (e) => {
    setFormData({
      ...formData,
      required_skills: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');

    try {
      const jobData = {
        ...formData,
        required_skills: formData.required_skills
          .split(',')
          .map((s) => s.trim())
          .filter((s) => s),
        salary_min: formData.salary_min ? parseFloat(formData.salary_min) : null,
        salary_max: formData.salary_max ? parseFloat(formData.salary_max) : null,
      };

      if (editingJob) {
        await employerAPI.updateJob(editingJob.id, jobData);
        setMessage('Job updated successfully!');
      } else {
        await employerAPI.createJob(jobData);
        setMessage('Job created successfully!');
      }

      setFormData({
        title: '',
        description: '',
        required_skills: '',
        location: '',
        job_type: 'full-time',
        salary_min: '',
        salary_max: '',
        status: 'active',
      });
      setEditingJob(null);
      setShowForm(false);
      fetchJobs();
    } catch (error) {
      const errors = error.response?.data?.errors;
      if (errors) {
        const errorMessages = Object.values(errors).flat().join(', ');
        setMessage(errorMessages);
      } else {
        setMessage(
          error.response?.data?.message || 'Failed to save job. Please try again.'
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (job) => {
    setEditingJob(job);
    setFormData({
      title: job.title,
      description: job.description,
      required_skills: Array.isArray(job.required_skills)
        ? job.required_skills.join(', ')
        : '',
      location: job.location,
      job_type: job.job_type,
      salary_min: job.salary_min || '',
      salary_max: job.salary_max || '',
      status: job.status,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;

    try {
      await employerAPI.deleteJob(id);
      setMessage('Job deleted successfully!');
      fetchJobs();
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Failed to delete job. Please try again.'
      );
    }
  };

  if (mode === 'list') {
    if (loading) {
      return (
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mx-auto"></div>
        </div>
      );
    }

    return (
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">My Job Postings</h2>
          <button
            onClick={() => setShowForm(true)}
            className="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-md"
          >
            Post New Job
          </button>
        </div>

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

        {showForm && (
          <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">
              {editingJob ? 'Edit Job' : 'Create New Job'}
            </h3>
            <JobForm
              formData={formData}
              handleChange={handleChange}
              handleSkillChange={handleSkillChange}
              handleSubmit={handleSubmit}
              submitting={submitting}
              onCancel={() => {
                setShowForm(false);
                setEditingJob(null);
                setFormData({
                  title: '',
                  description: '',
                  required_skills: '',
                  location: '',
                  job_type: 'full-time',
                  salary_min: '',
                  salary_max: '',
                  status: 'active',
                });
              }}
            />
          </div>
        )}

        {jobs.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-6 text-center text-gray-500">
            You haven't posted any jobs yet.
          </div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {job.title}
                    </h3>
                    <p className="text-gray-600 mt-1">
                      📍 {job.location} | 💼 {job.job_type}
                    </p>
                    {job.salary_min && job.salary_max && (
                      <p className="text-gray-600">
                        💰 ${job.salary_min.toLocaleString()} - ${job.salary_max.toLocaleString()}
                      </p>
                    )}
                    <p className="text-gray-700 mt-3 line-clamp-2">
                      {job.description.substring(0, 200)}...
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {job.required_skills?.slice(0, 5).map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-gray-500 mt-3">
                      Applications: {job.applications_count || 0} | Status:{' '}
                      <span className="capitalize">{job.status}</span>
                    </p>
                  </div>
                  <div className="ml-6 flex flex-col gap-2">
                    <button
                      onClick={() => navigate(`/employer/jobs/${job.id}/applicants`)}
                      className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md text-sm"
                    >
                      View Applicants
                    </button>
                    <button
                      onClick={() => handleEdit(job)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(job.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-semibold mb-4">Post New Job</h2>
      <JobForm
        formData={formData}
        handleChange={handleChange}
        handleSkillChange={handleSkillChange}
        handleSubmit={handleSubmit}
        submitting={submitting}
        message={message}
      />
    </div>
  );
};

const JobForm = ({
  formData,
  handleChange,
  handleSkillChange,
  handleSubmit,
  submitting,
  message,
  onCancel,
}) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Job Title *
        </label>
        <input
          type="text"
          name="title"
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Job Description *
        </label>
        <textarea
          name="description"
          rows={6}
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location *
          </label>
          <input
            type="text"
            name="location"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
            value={formData.location}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Job Type *
          </label>
          <select
            name="job_type"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
            value={formData.job_type}
            onChange={handleChange}
          >
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="remote">Remote</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Salary Min ($)
          </label>
          <input
            type="number"
            name="salary_min"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
            value={formData.salary_min}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Salary Max ($)
          </label>
          <input
            type="number"
            name="salary_max"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
            value={formData.salary_max}
            onChange={handleChange}
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Required Skills * (comma-separated)
        </label>
        <input
          type="text"
          name="required_skills"
          required
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
          placeholder="JavaScript, React, Node.js"
          value={formData.required_skills}
          onChange={handleSkillChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Status
        </label>
        <select
          name="status"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="active">Active</option>
          <option value="closed">Closed</option>
          <option value="draft">Draft</option>
        </select>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={submitting}
          className="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-md disabled:opacity-50"
        >
          {submitting ? 'Saving...' : 'Save Job'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-md"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default JobPosting;