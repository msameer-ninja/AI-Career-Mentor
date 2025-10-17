
import React, { useState } from 'react';
import { getResumeFeedback } from '../services/geminiService';
import MarkdownRenderer from './MarkdownRenderer';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
    </div>
);

const ResumeAnalyzer: React.FC = () => {
  const [jobDesc, setJobDesc] = useState('');
  const [resume, setResume] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!jobDesc.trim() || !resume.trim()) {
      setError('Please paste both the job description and your resume.');
      return;
    }
    setError('');
    setLoading(true);
    setFeedback('');
    try {
      const result = await getResumeFeedback(resume, jobDesc);
      setFeedback(result);
    } catch (err) {
      setError('An unexpected error occurred. Please try again later.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
        <header>
            <h1 className="text-4xl font-extrabold text-white tracking-tight">Resume Analyzer</h1>
            <p className="mt-2 text-lg text-gray-400">Get instant, AI-powered feedback on your resume against a job description.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label htmlFor="job-desc" className="block text-sm font-medium text-gray-300">Job Description</label>
                <textarea
                    id="job-desc"
                    value={jobDesc}
                    onChange={(e) => setJobDesc(e.target.value)}
                    placeholder="Paste the full job description here..."
                    className="w-full h-64 p-3 bg-gray-800 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
                />
            </div>
            <div className="space-y-2">
                <label htmlFor="resume" className="block text-sm font-medium text-gray-300">Your Resume</label>
                <textarea
                    id="resume"
                    value={resume}
                    onChange={(e) => setResume(e.target.value)}
                    placeholder="Paste your full resume text here..."
                    className="w-full h-64 p-3 bg-gray-800 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none transition-colors"
                />
            </div>
        </div>

        {error && <p className="text-red-400 text-center">{error}</p>}
        
        <div className="text-center">
            <button
                onClick={handleAnalyze}
                disabled={loading}
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
            >
                {loading ? 'Analyzing...' : 'Analyze Resume'}
            </button>
        </div>

        {loading && <LoadingSpinner />}

        {feedback && (
            <div className="p-6 bg-gray-950 border border-gray-700 rounded-lg mt-8">
                 <h2 className="text-2xl font-bold mb-4">Feedback Report</h2>
                 <MarkdownRenderer content={feedback} />
            </div>
        )}
    </div>
  );
};

export default ResumeAnalyzer;
