
import React, { useState } from 'react';
import { getSkillRecommendations } from '../services/geminiService';
import MarkdownRenderer from './MarkdownRenderer';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
    </div>
);

const SkillAdvisor: React.FC = () => {
    const [currentRole, setCurrentRole] = useState('');
    const [desiredRole, setDesiredRole] = useState('');
    const [currentSkills, setCurrentSkills] = useState('');
    const [recommendations, setRecommendations] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGetRecommendations = async () => {
        if (!currentRole.trim() || !desiredRole.trim() || !currentSkills.trim()) {
            setError('Please fill in all fields to get recommendations.');
            return;
        }
        setError('');
        setLoading(true);
        setRecommendations('');

        try {
            const result = await getSkillRecommendations(currentRole, desiredRole, currentSkills);
            setRecommendations(result);
        } catch (err) {
            setError('An error occurred while fetching recommendations.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-extrabold text-white tracking-tight">Skill Advisor</h1>
                <p className="mt-2 text-lg text-gray-400">Get a personalized learning path to bridge the gap to your next career goal.</p>
            </header>

            <div className="p-6 bg-gray-800 rounded-lg space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="current-role" className="block text-sm font-medium text-gray-300">Your Current Role</label>
                        <input
                            id="current-role"
                            type="text"
                            value={currentRole}
                            onChange={(e) => setCurrentRole(e.target.value)}
                            placeholder="e.g., Junior Software Engineer"
                            className="w-full mt-1 p-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label htmlFor="desired-role" className="block text-sm font-medium text-gray-300">Your Desired Role</label>
                        <input
                            id="desired-role"
                            type="text"
                            value={desiredRole}
                            onChange={(e) => setDesiredRole(e.target.value)}
                            placeholder="e.g., Cloud Solutions Architect"
                            className="w-full mt-1 p-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="current-skills" className="block text-sm font-medium text-gray-300">Your Current Skills</label>
                    <textarea
                        id="current-skills"
                        value={currentSkills}
                        onChange={(e) => setCurrentSkills(e.target.value)}
                        placeholder="List your skills, separated by commas (e.g., JavaScript, React, Node.js, Python)"
                        className="w-full h-24 mt-1 p-2 bg-gray-700 border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>
                 {error && <p className="text-red-400">{error}</p>}
                <div className="text-right">
                    <button
                        onClick={handleGetRecommendations}
                        disabled={loading}
                        className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-500 transition-colors"
                    >
                        {loading ? 'Generating...' : 'Get Recommendations'}
                    </button>
                </div>
            </div>

            {loading && <LoadingSpinner />}

            {recommendations && (
                <div className="p-6 bg-gray-950 border border-gray-700 rounded-lg mt-8">
                    <h2 className="text-2xl font-bold mb-4">Your Learning Path</h2>
                    <MarkdownRenderer content={recommendations} />
                </div>
            )}
        </div>
    );
};

export default SkillAdvisor;
