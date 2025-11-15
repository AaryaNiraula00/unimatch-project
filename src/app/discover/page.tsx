'use client';

import Link from 'next/link';
import Image from 'next/image';
import { organizations } from '../../data/organizations';

export default function DiscoverPage() {
  //Group organizations by category
  const groupedOrgs = organizations.reduce((acc, org) => {
    const category = org.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(org);
    return acc;
  }, {} as Record<string, typeof organizations>);

  return (
    <div className="min-h-screen bg-gray-100">
      {/*navbar components again*/}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-3xl font-bold tracking-tight">
              UniMatch
            </Link>

            <div className="flex items-center gap-6">
              <Link 
                href="/discover" 
                className="px-6 py-2 rounded-full bg-gray-200 text-black font-medium hover:bg-gray-300 transition"
              >
                Discover
              </Link>
              <Link 
                href="/" 
                className="px-6 py-2 text-black font-medium hover:text-gray-600 transition"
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

      {/*Main page to discover*/}
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Discover All Organizations</h1>
          <p className="text-xl text-gray-700">
            Browse through all available student organizations at UT Dallas
          </p>
        </div>

        {/*all orgs*/}
        <div className="space-y-16">
          {Object.entries(groupedOrgs).map(([category, orgs]) => (
            <div key={category}>
              <h2 className="text-3xl font-bold text-gray-400 mb-2">{category}</h2>
              <p className="text-gray-500 mb-8">
                {orgs.length} organization{orgs.length !== 1 ? 's' : ''} in this category
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {orgs.map((org) => (
                  <div key={org.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6">
                    <div className="flex flex-col items-center">
                      {/*all orgs and logo*/}
                      <div className="w-32 h-32 relative mb-4 rounded-2xl overflow-hidden bg-gray-100">
                        <Image
                          src={org.image}
                          alt={org.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/*all orgs and name*/}
                      <h3 className="text-xl font-bold text-center mb-3">
                        {org.name}
                      </h3>

                      {/*all orgs and description*/}
                      <p className="text-gray-600 text-center text-sm mb-4 line-clamp-4">
                        {org.description}
                      </p>

                      {/* Details */}
                      <div className="mt-4 w-full space-y-2 text-sm">
                        <div className="flex justify-between text-gray-600">
                          <span className="font-medium">Size:</span>
                          <span>{org.size}</span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                          <span className="font-medium">Focus:</span>
                          <span>{org.focusType}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-3">
                          {org.interests.slice(0, 2).map((interest, idx) => (
                            <span 
                              key={idx}
                              className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs"
                            >
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/*rec to take quiz!*/}
        <div className="text-center mt-16 py-12 bg-white rounded-2xl shadow-md">
          <h3 className="text-2xl font-bold mb-3">Want Personalized Recommendations?</h3>
          <p className="text-gray-600 mb-6">
            Take our quick quiz to find organizations that match your interests!
          </p>
          <Link
            href="/quiz"
            className="inline-block px-8 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-800 transition"
          >
            Take the Quiz
          </Link>
        </div>
      </main>
    </div>
  );
}