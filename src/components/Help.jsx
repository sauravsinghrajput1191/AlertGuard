import React from 'react';
import { Download } from 'lucide-react';

const tips = [
  {
    type: 'Earthquake',
    image: 'https://wallpaperaccess.com/full/2142389.jpg',
    points: [
      'Drop, Cover, and Hold On during shaking.',
      'Stay away from windows and heavy furniture.',
      'After shaking stops, evacuate the building carefully.'
    ]
  },
  {
    type: 'Flood',
    image: 'https://s.w-x.co/gettyimages-1243949370.jpg',
    points: [
      'Move to higher ground immediately.',
      'Do not walk or drive through flood waters.',
      'Keep emergency supplies handy.'
    ]
  },
  {
    type: 'Fire',
    image: 'https://img.freepik.com/premium-photo/fire-disaster_965427-2044.jpg',
    points: [
      'Know at least two escape routes.',
      'Stop, drop, and roll if clothes catch fire.',
      'Install and check smoke alarms regularly.'
    ]
  }
];

const emergencyContacts = [
  { region: 'USA', number: '911' },
  { region: 'India', number: '112' },
  { region: 'Japan', number: '119' },
  { region: 'UK', number: '999' }
];

const Help = () => {
  return (
    <div className="p-4 md:p-10 space-y-10 bg-slate-200">
      <h1 className="text-4xl font-bold text-center mb-6">Disaster Preparedness</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {tips.map((tip, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden">
            <img
              src={tip.image}
              alt={tip.type}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 space-y-2">
              <h2 className="text-xl font-semibold text-center">{tip.type} Safety Tips</h2>
              <ul className="list-disc pl-5 text-sm text-gray-700">
                {tip.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Emergency Contact Numbers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {emergencyContacts.map((contact, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-200"
            >
              <h3 className="text-lg font-semibold">{contact.region}</h3>
              <p className="text-xl text-red-600 font-bold">{contact.number}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 text-center">
        <h2 className="text-2xl font-bold mb-2">Download Preparedness Checklists</h2>
        <p className="mb-4 text-gray-600">Get printable resources to stay prepared.</p>
        <button className="inline-flex items-center gap-2 border border-gray-400 hover:border-black px-6 py-3 rounded-xl text-lg font-medium shadow-md bg-white hover:bg-gray-100 transition">
          <Download className="w-5 h-5" />
          Download PDF
        </button>
      </div>
    </div>
  );
};

export default Help;
