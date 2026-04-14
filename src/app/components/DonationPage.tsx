import { useState } from 'react';
import { Gift, Check, X } from 'lucide-react';

const DONATION_REQUESTS = [
  {
    id: 1,
    studentId: 'S12347',
    studentName: 'Alex Johnson',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    condition: 'Good',
    date: '2026-04-08',
    status: 'pending'
  },
  {
    id: 2,
    studentId: 'S12348',
    studentName: 'Emily Chen',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    category: 'Non-Fiction',
    condition: 'Excellent',
    date: '2026-04-09',
    status: 'pending'
  },
  {
    id: 3,
    studentId: 'S12349',
    studentName: 'Michael Brown',
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    category: 'Mystery',
    condition: 'Fair',
    date: '2026-04-10',
    status: 'approved'
  },
];

interface DonationPageProps {
  role: 'student' | 'librarian';
}

export default function DonationPage({ role }: DonationPageProps) {
  const [donations, setDonations] = useState(DONATION_REQUESTS);
  const [newDonation, setNewDonation] = useState({
    title: '',
    author: '',
    category: '',
    condition: 'Good'
  });

  const handleSubmitDonation = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Donation request submitted successfully!');
    setNewDonation({ title: '', author: '', category: '', condition: 'Good' });
  };

  const handleApprove = (id: number) => {
    setDonations(donations.map(d => d.id === id ? { ...d, status: 'approved' } : d));
  };

  const handleReject = (id: number) => {
    setDonations(donations.map(d => d.id === id ? { ...d, status: 'rejected' } : d));
  };

  if (role === 'student') {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 max-w-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
            <Gift className="w-6 h-6 text-purple-600" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Donate a Book</h2>
            <p className="text-sm text-gray-600">Contribute to the library collection</p>
          </div>
        </div>

        <form onSubmit={handleSubmitDonation} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Book Title
            </label>
            <input
              type="text"
              value={newDonation.title}
              onChange={(e) => setNewDonation({ ...newDonation, title: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Enter book title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Author
            </label>
            <input
              type="text"
              value={newDonation.author}
              onChange={(e) => setNewDonation({ ...newDonation, author: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Enter author name"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <input
              type="text"
              value={newDonation.category}
              onChange={(e) => setNewDonation({ ...newDonation, category: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Enter category"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Condition
            </label>
            <select
              value={newDonation.condition}
              onChange={(e) => setNewDonation({ ...newDonation, condition: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            >
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-3 rounded-xl hover:bg-purple-700 transition font-medium"
          >
            Submit Donation
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Book Donations</h1>
        <p className="text-gray-600">Review and manage donation requests</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Donation Requests</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {donations.map((donation) => (
            <div key={donation.id} className="px-6 py-4 hover:bg-gray-50 transition">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-medium text-gray-900">{donation.title}</h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        donation.status === 'pending'
                          ? 'bg-yellow-100 text-yellow-700'
                          : donation.status === 'approved'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {donation.status.charAt(0).toUpperCase() + donation.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">by {donation.author}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Student: {donation.studentName} ({donation.studentId})</span>
                    <span>Category: {donation.category}</span>
                    <span>Condition: {donation.condition}</span>
                    <span>Date: {donation.date}</span>
                  </div>
                </div>
                {donation.status === 'pending' && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApprove(donation.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(donation.id)}
                      className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
