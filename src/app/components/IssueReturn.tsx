import { useState } from 'react';
import { Calendar, Search, BookOpen } from 'lucide-react';

const AVAILABLE_BOOKS = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen' },
  { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger' },
];

const ISSUED_BOOKS = [
  {
    id: 3,
    title: '1984',
    author: 'George Orwell',
    studentId: 'S12345',
    studentName: 'John Doe',
    issueDate: '2026-04-01',
    dueDate: '2026-04-15'
  },
  {
    id: 6,
    title: 'Harry Potter and the Sorcerer\'s Stone',
    author: 'J.K. Rowling',
    studentId: 'S12346',
    studentName: 'Jane Smith',
    issueDate: '2026-04-05',
    dueDate: '2026-04-19'
  },
];

export default function IssueReturn() {
  const [activeTab, setActiveTab] = useState<'issue' | 'return'>('issue');
  const [studentId, setStudentId] = useState('');
  const [selectedBook, setSelectedBook] = useState('');
  const [issueDate, setIssueDate] = useState('');
  const [returnDate, setReturnDate] = useState('');

  const handleIssue = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Book issued successfully to ${studentId}`);
    setStudentId('');
    setSelectedBook('');
    setIssueDate('');
    setReturnDate('');
  };

  const handleReturn = (bookId: number) => {
    alert(`Book ${bookId} returned successfully`);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Issue & Return Books</h1>
        <p className="text-gray-600">Manage book circulation</p>
      </div>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab('issue')}
          className={`px-6 py-2 rounded-xl transition ${
            activeTab === 'issue'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Issue Book
        </button>
        <button
          onClick={() => setActiveTab('return')}
          className={`px-6 py-2 rounded-xl transition ${
            activeTab === 'return'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Return Book
        </button>
      </div>

      {activeTab === 'issue' ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 max-w-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Issue New Book</h2>
              <p className="text-sm text-gray-600">Fill in the details to issue a book</p>
            </div>
          </div>

          <form onSubmit={handleIssue} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Student ID
              </label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Enter student ID"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Book
              </label>
              <select
                value={selectedBook}
                onChange={(e) => setSelectedBook(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                required
              >
                <option value="">Choose a book</option>
                {AVAILABLE_BOOKS.map((book) => (
                  <option key={book.id} value={book.id}>
                    {book.title} by {book.author}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Issue Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Return Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-medium"
            >
              Issue Book
            </button>
          </form>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Currently Issued Books</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {ISSUED_BOOKS.map((book) => (
              <div key={book.id} className="px-6 py-4 hover:bg-gray-50 transition">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{book.title}</h3>
                    <p className="text-sm text-gray-600">{book.author}</p>
                    <div className="mt-2 flex items-center gap-4 text-sm">
                      <span className="text-gray-600">
                        Student: <span className="font-medium">{book.studentName}</span> ({book.studentId})
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-8">
                    <div>
                      <p className="text-sm text-gray-500">Issued</p>
                      <p className="text-sm font-medium text-gray-900">{book.issueDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Due</p>
                      <p className="text-sm font-medium text-gray-900">{book.dueDate}</p>
                    </div>
                    <button
                      onClick={() => handleReturn(book.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                    >
                      Mark Returned
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
