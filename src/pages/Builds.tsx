// src/pages/Builds.tsx
import Nav from '../components/Nav';

interface ExampleBuild {
  name: string;
  total: number;
  parts: number;
}

const exampleBuilds: ExampleBuild[] = [
  { name: 'Budget Gaming Build', total: 3299, parts: 8 },
  { name: 'Mid-Range Ryzen 7000', total: 5899, parts: 8 },
  { name: 'High-End RTX 4080 Super', total: 12999, parts: 8 },
];

export default function Builds() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Nav />
      <div className="container mx-auto p-8">
        <h1 className="text-4xl font-bold mb-10 text-purple-800">Completed Builds</h1>
        <div className="grid md:grid-cols-3 gap-10">
          {exampleBuilds.map((build, i) => (
            <div key={i} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gray-200 border-2 border-dashed rounded-t-lg w-full h-64" />
              <div className="p-6 text-center">
                <h2 className="text-2xl font-bold mb-3">{build.name}</h2>
                <p className="text-3xl font-bold text-orange-600 mb-2">RM {build.total}</p>
                <p className="text-gray-600 mb-6">{build.parts} parts</p>
                <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded font-semibold transition">
                  View Build
                </button>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center mt-16 text-gray-600 text-lg">
          Your saved builds will appear here automatically!<br />
          (User-submitted builds coming soon)
        </p>
      </div>
    </div>
  );
}