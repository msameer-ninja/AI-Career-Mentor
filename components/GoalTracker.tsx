
import React, { useState } from 'react';
import { getGoalPlan } from '../services/geminiService';
import { GoalStep } from '../types';
import { TargetIcon } from './Icons';

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
    </div>
);

const GoalTracker: React.FC = () => {
    const [longTermGoal, setLongTermGoal] = useState('');
    const [steps, setSteps] = useState<GoalStep[]>([]);
    const [completedSteps, setCompletedSteps] = useState<boolean[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGeneratePlan = async () => {
        if (!longTermGoal.trim()) {
            setError('Please define your long-term goal.');
            return;
        }
        setError('');
        setLoading(true);
        setSteps([]);
        setCompletedSteps([]);

        try {
            const plan = await getGoalPlan(longTermGoal);
            setSteps(plan);
            setCompletedSteps(new Array(plan.length).fill(false));
        } catch (err: any) {
            setError(err.message || 'Failed to generate a plan.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };
    
    const handleToggleStep = (index: number) => {
        const newCompletedSteps = [...completedSteps];
        newCompletedSteps[index] = !newCompletedSteps[index];
        setCompletedSteps(newCompletedSteps);
    };

    const progress = completedSteps.filter(Boolean).length / (steps.length || 1) * 100;

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-4xl font-extrabold text-white tracking-tight">Career Goal Tracker</h1>
                <p className="mt-2 text-lg text-gray-400">Define your destination, and let AI map out the journey.</p>
            </header>

            <div className="p-6 bg-gray-800 rounded-lg space-y-4">
                <div>
                    <label htmlFor="long-term-goal" className="block text-sm font-medium text-gray-300">What is your long-term career goal?</label>
                    <div className="flex mt-1">
                        <input
                            id="long-term-goal"
                            type="text"
                            value={longTermGoal}
                            onChange={(e) => setLongTermGoal(e.target.value)}
                            placeholder="e.g., Become a Staff Engineer in 3 years"
                            className="w-full p-2 bg-gray-700 border border-gray-600 rounded-l-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                        <button
                            onClick={handleGeneratePlan}
                            disabled={loading}
                            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-r-md hover:bg-blue-700 disabled:bg-gray-500"
                        >
                            {loading ? '...' : 'Create Plan'}
                        </button>
                    </div>
                    {error && <p className="text-red-400 mt-2">{error}</p>}
                </div>
            </div>

            {loading && <LoadingSpinner />}

            {steps.length > 0 && (
                 <div className="space-y-4">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Your Action Plan</h2>
                        <div className="w-full bg-gray-700 rounded-full h-2.5">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.5s ease-in-out' }}></div>
                        </div>
                        <p className="text-sm text-gray-400 text-right mt-1">{Math.round(progress)}% Complete</p>
                    </div>

                    {steps.map((step, index) => (
                        <div key={index} className="flex items-start p-4 bg-gray-800 rounded-lg border border-gray-700">
                             <input
                                type="checkbox"
                                checked={completedSteps[index] || false}
                                onChange={() => handleToggleStep(index)}
                                className="h-6 w-6 mt-1 rounded border-gray-500 text-blue-600 focus:ring-blue-500 bg-gray-700 cursor-pointer"
                            />
                            <div className={`ml-4 flex-1 ${completedSteps[index] ? 'line-through text-gray-500' : ''}`}>
                                <h3 className="text-lg font-semibold">{step.title}</h3>
                                <p className="text-gray-300 mt-1">{step.description}</p>
                                <div className="flex items-center text-sm text-blue-400 mt-2">
                                    <TargetIcon className="w-4 h-4 mr-2" />
                                    <span>Milestone: {step.milestone}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default GoalTracker;
