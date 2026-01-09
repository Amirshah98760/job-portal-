import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              AI-Powered Job Portal
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Find your dream job or discover the perfect candidate
            </p>
            {!isAuthenticated && (
              <div className="flex justify-center gap-4">
                <Link
                  to="/register"
                  className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition"
                >
                  Get Started
                </Link>
                <Link
                  to="/login"
                  className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🤖"
              title="AI-Powered Matching"
              description="Our advanced AI analyzes your skills and matches you with the perfect job opportunities."
            />
            <FeatureCard
              icon="📄"
              title="Smart CV Parsing"
              description="Upload your CV and let AI extract your skills, experience, and qualifications automatically."
            />
            <FeatureCard
              icon="⚡"
              title="Instant Recommendations"
              description="Get personalized job recommendations based on your profile and preferences."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              step="1"
              title="Create Account"
              description="Sign up as a job seeker or employer and complete your profile."
            />
            <StepCard
              step="2"
              title="Upload CV / Post Job"
              description="Job seekers upload CVs for AI parsing. Employers post job listings with requirements."
            />
            <StepCard
              step="3"
              title="Get Matched"
              description="AI matches candidates with jobs and ranks them by compatibility score."
            />
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <StatCard number="1000+" label="Active Jobs" />
            <StatCard number="500+" label="Companies" />
            <StatCard number="5000+" label="Job Seekers" />
            <StatCard number="95%" label="Match Accuracy" />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white rounded-lg shadow-lg p-6 text-center">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const StepCard = ({ step, title, description }) => (
  <div className="bg-white rounded-lg shadow-lg p-6">
    <div className="text-4xl font-bold text-primary mb-4">{step}</div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const StatCard = ({ number, label }) => (
  <div>
    <div className="text-4xl font-bold mb-2">{number}</div>
    <div className="text-blue-100">{label}</div>
  </div>
);

export default Home;