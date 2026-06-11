'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [valuations, setValuations] = useState<any>(null);
  const [error, setError] = useState('');
  const [extractedItem, setExtractedItem] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files).slice(0, 3));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setValuations(null);
    setExtractedItem(null);

    try {
      const formData = new FormData();
      files.forEach((file) => formData.append('photos', file));

      const res = await fetch('/api/valuate', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Failed to valuate item');
      }

      const data = await res.json();
      setExtractedItem(data.extracted || { primary_type: data.itemName });
      setValuations(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <main className="max-w-2xl mx-auto">
        <nav className="flex justify-end mb-4">
          <Link
            href="/about"
            className="text-blue-600 hover:text-blue-700 font-medium transition"
          >
            About Us →
          </Link>
        </nav>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">Heirloom Valuator</h1>
        <p className="text-slate-600 mb-8">Upload up to 3 photos. We'll value your item using multiple sources.</p>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              📸 Upload Photos (up to 3)
            </label>
            <p className="text-sm text-slate-500 mb-3">We'll automatically identify your item type, age, materials, and condition from the photos.</p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg"
              required
            />
            {files.length > 0 && (
              <p className="text-sm text-slate-600 mt-2">✓ {files.length} file(s) selected</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || files.length === 0}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-bold py-2 px-4 rounded-lg transition"
          >
            {loading ? '⏳ Analyzing...' : '🔍 Identify & Valuate'}
          </button>
        </form>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-8">
            {error}
          </div>
        )}

        {valuations && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">✓ Item Identified & Valued</h2>

            {extractedItem && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h3 className="font-bold text-slate-900 mb-3">Item Details (Auto-Identified)</h3>
                <div className="grid grid-cols-2 gap-4">
                  {extractedItem.primary_type && (
                    <div>
                      <p className="text-sm text-slate-600">Type</p>
                      <p className="font-semibold text-slate-900">{extractedItem.primary_type}</p>
                    </div>
                  )}
                  {extractedItem.estimated_age && (
                    <div>
                      <p className="text-sm text-slate-600">Age</p>
                      <p className="font-semibold text-slate-900">{extractedItem.estimated_age}</p>
                    </div>
                  )}
                  {extractedItem.materials && (
                    <div className="col-span-2">
                      <p className="text-sm text-slate-600">Materials</p>
                      <p className="font-semibold text-slate-900">{extractedItem.materials}</p>
                    </div>
                  )}
                  {extractedItem.condition && (
                    <div>
                      <p className="text-sm text-slate-600">Condition</p>
                      <p className="font-semibold text-slate-900">{extractedItem.condition}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <p className="text-sm text-slate-600">Average Estimate</p>
                <p className="text-3xl font-bold text-green-600">
                  ${valuations.averageEstimate?.toFixed(2) || 'N/A'}
                </p>
              </div>
              {valuations.sources && valuations.sources.length > 0 && (
                <div>
                  <h3 className="font-semibold text-slate-900 mb-3">Sources</h3>
                  {valuations.sources.map((source: any, idx: number) => (
                    <div key={idx} className="bg-slate-50 p-3 rounded mb-2">
                      <p className="font-medium text-slate-900">{source.source || source.name}</p>
                      <p className="text-slate-600 font-semibold">${source.value?.toFixed(2) || 'N/A'}</p>
                    </div>
                  ))}
                </div>
              )}
              {valuations.sources?.length === 0 && (
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    ℹ️ No valuations yet. Add API keys in Settings to enable real valuations from SnapAppraise, WhatItIs.AI, and eBay.
                  </p>
                </div>
              )}
            </div>

            <button
              onClick={async () => {
                setLoading(true);
                try {
                  const itemName = extractedItem?.primary_type || valuations.itemName || 'Item';
                  const res = await fetch('/api/ebay-list', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      itemName,
                      estimate: valuations.averageEstimate,
                      photoPaths: files.map(f => f.name),
                      description: `${itemName}\n\nEstimated Value: $${valuations.averageEstimate?.toFixed(2) || 'N/A'}\n\nMaterials: ${extractedItem?.materials || 'See photo'}\nCondition: ${extractedItem?.condition || 'See photo'}`,
                    }),
                  });
                  const data = await res.json();

                  if (data.requiresAuth) {
                    window.location.href = '/settings';
                  } else if (res.ok && data.ebayUrl) {
                    alert(`✓ Listing published on eBay!\n\nURL: ${data.ebayUrl}\n\nPrice: $${data.price}\nEstimated Value: $${data.estimatedValue}`);
                  } else if (res.ok) {
                    alert(`Listing created! ID: ${data.listingId}`);
                  } else {
                    alert('Error: ' + (data.error || 'Failed to create listing'));
                  }
                } catch (err) {
                  alert('Error: ' + (err instanceof Error ? err.message : 'Unknown error'));
                } finally {
                  setLoading(false);
                }
              }}
              disabled={loading || !valuations.averageEstimate}
              className="w-full mt-6 bg-green-600 hover:bg-green-700 disabled:bg-slate-400 text-white font-bold py-2 px-4 rounded-lg transition"
            >
              {loading ? 'Processing...' : '🛒 List on eBay'}
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
