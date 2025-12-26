// src/pages/Builder.tsx
import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import Nav from '../components/Nav';
import type { ProductWithSpecs, Build } from '../types/product';
import { fetchProductsByCategory } from '../api/products';

const categories = [
  'CPU', 'CPU Cooler', 'Motherboard', 'RAM',
  'Storage', 'GPU', 'Case', 'PSU'
];

export default function Builder() {
  const [build, setBuild] = useState<Build>({});
  const [currentCat, setCurrentCat] = useState<string>('');

  // Load & save build
  useEffect(() => {
    const saved = localStorage.getItem('currentBuild');
    if (saved) setBuild(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('currentBuild', JSON.stringify(build));
  }, [build]);

  // Fetch products by category
  const { data: results = [], isLoading, isError, error } = useQuery<ProductWithSpecs[], Error>({
    queryKey: ['products', currentCat],
    queryFn: () => fetchProductsByCategory(currentCat),
    enabled: !!currentCat,
    staleTime: 5 * 60 * 1000,
  });

  const addPart = (part: ProductWithSpecs) => {
    setBuild(prev => ({ ...prev, [currentCat]: part }));
    setCurrentCat('');
  };

  const total = Object.values(build).reduce(
    (sum, p) => sum + parseFloat(p?.price || '0'),
    0
  );

  const selectedCount = Object.keys(build).length;

  return (
    <div className="h-screen bg-linear-to-b from-black via-purple-950 to-black text-white flex flex-col">
      <Nav />

      <div className="flex-1 mx-auto px-6 py-12 max-w-7xl flex flex-col">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-linear-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Your Dream PC Build
          </h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 mt-8">
            <p className="text-2xl text-gray-300">
              {selectedCount} / {categories.length} parts selected
            </p>
            <p className="text-4xl font-bold text-pink-400">
              Total: RM {total.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-10 flex-1">
          {/* Left: Selected Parts */}
          <div className="space-y-6 ">
            <h2 className="text-3xl font-semibold mb-6 text-purple-300">Selected Components</h2>
            <div className="grid gap-6">
              {categories.map((cat) => {
                const part = build[cat];
                return (
                  <div
                    key={cat}
                    className={`relative overflow-hidden rounded-2xl transition-all duration-500 p-6 backdrop-blur-sm ${
                      part
                        ? 'bg-linear-to-r from-purple-900/50 to-pink-900/50 border-2 border-purple-500/50 shadow-2xl'
                        : 'bg-gray-900/50 border-2 border-dashed border-gray-600 hover:border-purple-500/50'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="text-xl font-semibold text-purple-200">{cat}</h3>
                      {part ? (
                        <div className="text-right">
                          <a
                            href={part.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block text-lg font-medium text-pink-300 hover:text-pink-100 transition mb-1"
                          >
                            {part.name}
                          </a>
                          <p className="text-2xl font-bold text-green-400">RM {part.price}</p>
                        </div>
                      ) : (
                        <button
                          onClick={() => setCurrentCat(cat)}
                          className="px-6 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-full font-semibold hover:scale-105 transition"
                        >
                          + Add {cat}
                        </button>
                      )}
                    </div>

                    {part && (
                      <button
                        onClick={() => {
                          const newBuild = { ...build };
                          delete newBuild[cat];
                          setBuild(newBuild);
                        }}
                        className="absolute top-4 right-4 text-gray-400 hover:text-red-400 transition"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Search Panel */}
          <div className="flex flex-col">
            {!currentCat ? (
              <div className="flex-1 flex items-center justify-center bg-gray-900/30 rounded-3xl backdrop-blur-sm border-2 border-dashed border-purple-600">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-6 bg-linear-to-br from-purple-600 to-pink-600 rounded-full opacity-20 blur-xl"></div>
                  <p className="text-3xl font-light text-gray-400">
                    Click "+ Add" on any category to browse parts
                  </p>
                </div>
              </div>
            ) : (
              <div className="bg-gray-900/80 rounded-3xl shadow-2xl backdrop-blur-md border border-purple-500/30 flex flex-col">
                {/* Fixed Header */}
                <div className="flex justify-between items-center p-8 border-b border-purple-500/20">
                  <h2 className="text-3xl font-bold text-purple-300">
                    {currentCat} Parts ({results.length})
                  </h2>
                  <button
                    onClick={() => setCurrentCat('')}
                    className="text-gray-400 hover:text-white text-3xl font-light hover:scale-110 transition"
                  >
                    ✕
                  </button>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 p-8 max-h-96 overflow-y-auto">
                  {isLoading ? (
                    <div className="flex items-center justify-center h-full">
                      <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  ) : isError ? (
                    <div className="flex items-center justify-center h-full text-red-400">
                      <p className="text-xl">Error: {(error as Error)?.message}</p>
                    </div>
                  ) : results.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      <p className="text-xl">No parts found for {currentCat}</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {results.map((part) => (
                        <div
                          key={part.id}
                          className="bg-gray-800/50 rounded-2xl overflow-hidden hover:ring-4 ring-purple-500/50 transition-all group"
                        >
                          <div className="h-48 bg-gray-900 flex items-center justify-center p-4">
                            <img
                              src={part.imageUrl || '/images/placeholder-part.png'}
                              alt={part.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                          <div className="p-6">
                            <h3 className="font-semibold text-base line-clamp-2 mb-4 group-hover:text-purple-300 transition">
                              {part.name}
                            </h3>
                            <p className="text-3xl font-bold text-green-400 mb-6">
                              RM {part.price}
                            </p>
                            <div className="flex gap-3">
                              <a
                                href={part.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 text-center py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-medium transition"
                              >
                                View on Shopee
                              </a>
                              <button
                                onClick={() => addPart(part)}
                                className="flex-1 py-3 bg-linear-to-r from-purple-600 to-pink-600 rounded-lg font-semibold hover:scale-105 transition"
                              >
                                Add to Build
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}