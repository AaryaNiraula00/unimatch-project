import Link from 'next/link';
import Image from 'next/image';

interface Organization {
  name: string;
  image: string;
}

export default function HomePage() {
  const organizations: Organization[] = [
    { name: '180 degrees consulting', image: '/orgs/180degrees.jpg' },
    { name: 'Aaja nachle', image: '/orgs/aaja.jpg' },
    { name: 'SUAAB', image: '/orgs/suaab.jpg' },
    { name: 'AIS', image: '/orgs/ais.jpg' },
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="text-3xl font-bold tracking-tight">
              UniMatch
            </Link>

            {/* Nav Links */}
            <div className="flex items-center gap-6">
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

      {/* Hero Section */}
      <main className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Enhancing student experience one event at a time
          </h1>
          
          <p className="text-xl leading-relaxed max-w-4xl mx-auto mb-10">
            Balancing social and academic life while staying true to your personal interests can be 
            challenging. That's where we come in! Join us to receive a personalized database of 
            campus events, helping you discover opportunities and enjoy student life—one step at a time.
          </p>

          <Link 
            href="/quiz"
            className="inline-block px-10 py-3 rounded-full bg-black text-white text-lg font-medium hover:bg-gray-800 transition"
          >
            Join Us
          </Link>
        </div>

        {/* Organizations Showcase */}
        <div className="mt-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {organizations.map((org, index) => (
              <div key={index} className="text-center">
                <p className="text-sm text-gray-400 uppercase tracking-wider mb-4 font-medium">
                  {org.name}
                </p>
                <div className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-lg transition aspect-square relative">
                  <Image 
                    src={org.image}
                    alt={org.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}