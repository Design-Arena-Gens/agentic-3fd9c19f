'use client';

import { useState } from 'react';

export default function Home() {
  const [topic, setTopic] = useState('');
  const [style, setStyle] = useState('educational');
  const [tone, setTone] = useState('energetic');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState('');
  const [editGuide, setEditGuide] = useState('');

  const generateScript = async () => {
    if (!topic.trim()) {
      alert('Please enter a video topic');
      return;
    }

    setLoading(true);
    setScript('');
    setEditGuide('');

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic, style, tone }),
      });

      const data = await response.json();

      if (data.error) {
        alert(data.error);
      } else {
        setScript(data.script);
        setEditGuide(data.editGuide);
      }
    } catch (error) {
      alert('Failed to generate script. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const downloadScript = () => {
    const element = document.createElement('a');
    const file = new Blob([script + '\n\n---\n\nEDITING GUIDE:\n\n' + editGuide], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `youtube-script-${Date.now()}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-gray-900 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-12 pt-8">
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-transparent bg-clip-text mb-4">
            YouTube Script Generator
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Your Personal YouTube Script Writer & Editor Assistant
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
              Video Details
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Video Topic
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., How AI is Changing Content Creation"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400 outline-none transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Video Style
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400 outline-none transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="educational">Educational</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="vlog">Vlog</option>
                  <option value="tutorial">Tutorial</option>
                  <option value="review">Review</option>
                  <option value="storytelling">Storytelling</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Tone
                </label>
                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 dark:border-gray-600 focus:border-purple-500 dark:focus:border-purple-400 outline-none transition-colors bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option value="energetic">Energetic</option>
                  <option value="calm">Calm & Professional</option>
                  <option value="humorous">Humorous</option>
                  <option value="inspirational">Inspirational</option>
                  <option value="casual">Casual & Friendly</option>
                </select>
              </div>

              <button
                onClick={generateScript}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg"
              >
                {loading ? '✨ Generating Magic...' : '🎬 Generate Script & Edit Guide'}
              </button>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
              ⏱️ Video Length Guide
            </h2>
            <div className="space-y-4 text-sm">
              <div className="p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <p className="font-semibold text-purple-700 dark:text-purple-300 mb-2">5-6 Minute Video Structure:</p>
                <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• Hook: 15-20 seconds</li>
                  <li>• Intro: 20-30 seconds</li>
                  <li>• Main Content: 3.5-4 minutes</li>
                  <li>• Call to Action: 20-30 seconds</li>
                  <li>• Outro: 20-30 seconds</li>
                </ul>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <p className="font-semibold text-blue-700 dark:text-blue-300 mb-2">Pro Tips:</p>
                <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                  <li>✓ Include pattern interrupts every 30s</li>
                  <li>✓ Use visual effects to maintain attention</li>
                  <li>✓ Add B-roll to illustrate key points</li>
                  <li>✓ Include text overlays for emphasis</li>
                  <li>✓ Use jump cuts to remove dead air</li>
                </ul>
              </div>

              <div className="p-4 bg-pink-50 dark:bg-pink-900/20 rounded-lg">
                <p className="font-semibold text-pink-700 dark:text-pink-300 mb-2">Editing Software:</p>
                <ul className="space-y-1 text-gray-700 dark:text-gray-300">
                  <li>• DaVinci Resolve (Free)</li>
                  <li>• Adobe Premiere Pro</li>
                  <li>• Final Cut Pro</li>
                  <li>• CapCut (Mobile/Desktop)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {(script || editGuide) && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                📝 Your Script & Edit Guide
              </h2>
              <button
                onClick={downloadScript}
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition-colors shadow-md"
              >
                💾 Download
              </button>
            </div>

            {script && (
              <div className="mb-8">
                <h3 className="text-xl font-bold text-purple-600 dark:text-purple-400 mb-4">
                  🎬 Video Script
                </h3>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 whitespace-pre-wrap font-mono text-sm border-2 border-purple-200 dark:border-purple-800 max-h-96 overflow-y-auto">
                  {script}
                </div>
              </div>
            )}

            {editGuide && (
              <div>
                <h3 className="text-xl font-bold text-pink-600 dark:text-pink-400 mb-4">
                  ✂️ Professional Editing Guide
                </h3>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-6 whitespace-pre-wrap font-mono text-sm border-2 border-pink-200 dark:border-pink-800 max-h-96 overflow-y-auto">
                  {editGuide}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
