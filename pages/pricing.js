import { useState } from 'react';

export default function Pricing() {
  const [view, setView] = useState('cards');

  const chats = [
    { sender: 'user', text: "What’s included in the Free Plan?" },
    { sender: 'bot', text: 'Scan up to 1MB and manual deletion.' },
    { sender: 'user', text: 'And Premium?' },
    { sender: 'bot', text: 'Unlimited scans, auto-cleanup, $4.99/mo.' },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20 text-center">
      <h1 className="text-4xl text-primary font-bold mb-6">Pricing</h1>

      <div className="flex justify-center gap-3 mb-8">
        <button
          onClick={() => setView('cards')}
          className={`px-4 py-2 rounded ${
            view === 'cards' ? 'bg-primary text-white' : 'bg-neutral-800 text-white'
          }`}
        >
          Card View
        </button>
        <button
          onClick={() => setView('chat')}
          className={`px-4 py-2 rounded ${
            view === 'chat' ? 'bg-primary text-white' : 'bg-neutral-800 text-white'
          }`}
        >
          Chat View
        </button>
      </div>

      {view === 'cards' ? (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-neutral-900 rounded-xl">
            <h3 className="text-2xl font-bold">Free</h3>
            <p className="mt-4 text-neutral-300">$0 — scan up to 1MB</p>
            <ul className="mt-6 text-neutral-300 space-y-2">
              <li>Manual deletion</li>
              <li>Basic scanning</li>
            </ul>
          </div>

          <div className="p-6 bg-neutral-900 rounded-xl border-2 border-primary">
            <h3 className="text-2xl font-bold">Premium</h3>
            <p className="mt-4 text-neutral-300">$4.99 / month</p>
            <ul className="mt-6 text-neutral-300 space-y-2">
              <li>Unlimited scans</li>
              <li>Auto cleanup & batch deletes</li>
              <li>Priority support</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto bg-neutral-900 rounded-xl p-6">
          {chats.map((c, i) => (
            <div
              key={i}
              className={`my-3 flex ${c.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`px-4 py-2 rounded-xl ${
                  c.sender === 'user' ? 'bg-primary text-white' : 'bg-neutral-800 text-neutral-100'
                }`}
              >
                {c.text}
              </div>
            </div>
          ))}

          <div className="mt-6 flex justify-center gap-4">
            <button className="px-4 py-2 rounded bg-neutral-700 text-white">Get Free</button>
            <button className="px-4 py-2 rounded bg-primary text-white">Get Premium</button>
          </div>
        </div>
      )}
    </section>
  );
}
