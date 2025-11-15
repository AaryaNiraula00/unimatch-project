'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { organizations } from '../../data/organizations';

interface Recommendation {
  id: string;
  name: string;
  matchReason: string;
  matchScore: number;
}

export default function RecommendationsPage() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        //Get quiz answers from localStorage
        const answersString = localStorage.getItem('quizAnswers');
        if (!answersString) {
          setError('No quiz answers found. Please take the quiz first.');
          setLoading(false);
          return;
        }

        const answers = JSON.parse(answersString);

        //call api route made & get recs
        const response = await fetch('/api/get-recommendations', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ answers }),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch recommendations');
        }

        const data = await response.json();
        setRecommendations(data.recommendations);
        setLoading(false);
      } catch (err) {
        console.error('Error:', err);
        setError('Failed to load recommendations. Please try again.');
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  // Get full organization details
  const getOrgDetails = (orgId: string) => {
    return organizations.find(org => org.id === orgId);
  };

  //group recs by category
  const groupedRecommendations = recommendations.reduce((acc, rec) => {
    const org = getOrgDetails(rec.id);
    if (org) {
      const category = org.category;
      if (!acc[category]) {
        acc[category] = [];
      }
      acc[category].push({ ...rec, org });
    }
    return acc;
  }, {} as Record<string, Array<Recommendation & { org: any }>>);

  return (
    <div className="min-h-screen bg-gray-100">
      {/*navbar components againnn*/}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-3xl font-bold tracking-tight">
              UniMatch
            </Link>

            <div className="flex items-center gap-6">
              <Link 
                href="/discover" 
                className="px-6 py-2 text-black font-medium hover:text-gray-600 transition"
              >
                Discover
              </Link>
              <Link 
                href="/" 
                className="px-6 py-2 rounded-full bg-gray-200 text-black font-medium hover:bg-gray-300 transition"
              >
                Home
              </Link>
              <Link 
                href="/about" 
                className="px-6 py-2 text-black font-medium hover:text-gray-600 transition"
              >
                About
              </Link>
              <Link 
                href="/quiz" 
                className="px-8 py-2 rounded-full bg-black text-white font-medium hover:bg-gray-800 transition"
              >
                Join Us
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/*actual page*/}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Filtered Recommendations For You</h1>
          <p className="text-xl text-gray-700">
            Here are recommended events we have catered for you based on your preferences quiz!
          </p>
        </div>

        {loading && (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
            <p className="mt-4 text-gray-600">Finding the perfect organizations for you...</p>
          </div>
        )}

        {error && (
          <div className="text-center py-20">
            <p className="text-red-600 text-lg">{error}</p>
            <Link 
              href="/quiz"
              className="inline-block mt-4 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
            >
              Take the Quiz
            </Link>
          </div>
        )}

        {!loading && !error && recommendations.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">No recommendations found. Please try again.</p>
          </div>
        )}

        {!loading && !error && recommendations.length > 0 && (
          <div className="space-y-16">
            {Object.entries(groupedRecommendations).map(([category, recs]) => (
              <div key={category}>
                <h2 className="text-3xl font-bold text-gray-400 mb-2">{category}</h2>
                <p className="text-gray-500 mb-8">
                  Events based on {category.toLowerCase()} interest:
                </p>

                {/*maps each rec by category & displays on page (no hardcode! again)*/}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {recs.map((rec) => (
                    <div key={rec.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6">
                      <div className="flex flex-col items-center">
                        {/*all recs and logo*/}
                        <div className="w-32 h-32 relative mb-4 rounded-2xl overflow-hidden bg-gray-100">
                          <Image
                            src={rec.org.image}
                            alt={rec.org.name}
                            fill
                            className="object-cover"
                          />
                        </div>

                        {/*all recs and name*/}
                        <h3 className="text-xl font-bold text-center mb-2">
                          {rec.org.name}
                        </h3>

                        {/* Match Score */}
                        <div className="mb-3">
                          <span className="inline-block px-4 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                            {rec.matchScore}% Match
                          </span>
                        </div>

                        {/* Match Reason */}
                        <p className="text-gray-600 text-center text-sm mb-4">
                          {rec.matchReason}
                        </p>

                        {/* Organization Description */}
                        <p className="text-gray-500 text-center text-sm line-clamp-3">
                          {rec.org.description}
                        </p>

                        {/* Details */}
                        <div className="mt-4 w-full space-y-2 text-sm text-gray-600">
                          <div className="flex justify-between">
                            <span className="font-medium">Size:</span>
                            <span>{rec.org.size}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="font-medium">Focus:</span>
                            <span>{rec.org.focusType}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/*retake quiz button (only if no error and use went thru all recs)*/}
        {!loading && !error && recommendations.length > 0 && (
          <div className="text-center mt-16">
            <Link
              href="/quiz"
              className="inline-block px-8 py-3 bg-gray-200 text-black rounded-full font-medium hover:bg-gray-300 transition"
            >
              Retake Quiz
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}