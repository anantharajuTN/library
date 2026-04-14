import { useState } from 'react';
import { Search, BookOpen, ArrowLeftRight, BookPlus, Gift, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import DonationPage from './DonationPage';

const MOCK_BOOKS = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Classic', available: true },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Classic', available: true },
  { id: 3, title: '1984', author: 'George Orwell', category: 'Science Fiction', available: false },
  { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Romance', available: true },
  { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', category: 'Classic', available: true },
  { id: 6, title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', category: 'Fantasy', available: false },
];

const ISSUED_BOOKS = [
  { id: 3, title: '1984', author: 'George Orwell', issueDate: '2026-04-01', dueDate: '2026-04-15' },
  { id: 6, title: 'Harry Potter and the Sorcerer\'s Stone', author: 'J.K. Rowling', issueDate: '2026-04-05', dueDate: '2026-04-19' },
];

export default function StudentDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeView, setActiveView] = useState<'dashboard' | 'issued' | 'donate'>('dashboard');
  const navigate = useNavigate();

  const categories = ['All', 'Classic', 'Science Fiction', 'Romance', 'Fantasy'];

  const filteredBooks = MOCK_BOOKS.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleLogout = () => {
    navigate('/');
  };

  if (activeView === 'issued') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Library Portal</h1>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveView('dashboard')}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveView('issued')}
              className="px-4 py-2 text-blue-600 border-b-2 border-blue-600"
            >
              My Books
            </button>
            <button
              onClick={() => setActiveView('donate')}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
            >
              Donate
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Currently Issued Books</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {ISSUED_BOOKS.map((book) => (
                <div key={book.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{book.title}</h3>
                    <p className="text-sm text-gray-600">{book.author}</p>
                  </div>
                  <div className="flex items-center gap-8">
                    <div>
                      <p className="text-sm text-gray-500">Issued</p>
                      <p className="text-sm font-medium text-gray-900">{book.issueDate}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Due Date</p>
                      <p className="text-sm font-medium text-gray-900">{book.dueDate}</p>
                    </div>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                      Return
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (activeView === 'donate') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">Library Portal</h1>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveView('dashboard')}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveView('issued')}
              className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
            >
              My Books
            </button>
            <button
              onClick={() => setActiveView('donate')}
              className="px-4 py-2 text-blue-600 border-b-2 border-blue-600"
            >
              Donate
            </button>
          </div>

          <DonationPage role="student" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-xl font-bold text-gray-900">Library Portal</h1>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveView('dashboard')}
            className="px-4 py-2 text-blue-600 border-b-2 border-blue-600"
          >
            Dashboard
          </button>
          <button
            onClick={() => setActiveView('issued')}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
          >
            My Books
          </button>
          <button
            onClick={() => setActiveView('donate')}
            className="px-4 py-2 text-gray-600 hover:text-gray-900 transition"
          >
            Donate
          </button>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome back, Student</h2>
          <p className="text-gray-600">Browse and manage your books</p>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          <button className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition text-left">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
              <BookPlus className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Issue Book</h3>
            <p className="text-sm text-gray-500">Borrow a new book</p>
          </button>

          <button
            onClick={() => setActiveView('issued')}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition text-left"
          >
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">My Books</h3>
            <p className="text-sm text-gray-500">{ISSUED_BOOKS.length} books issued</p>
          </button>

          <button className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition text-left">
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
              <ArrowLeftRight className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Return Book</h3>
            <p className="text-sm text-gray-500">Return borrowed books</p>
          </button>

          <button
            onClick={() => setActiveView('donate')}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-md transition text-left"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
              <Gift className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-1">Donate Book</h3>
            <p className="text-sm text-gray-500">Contribute to library</p>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books by title or author"
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            />
          </div>

          <div className="flex gap-2 mb-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Available Books</h2>
          </div>
          <div className="divide-y divide-gray-200">
            {filteredBooks.map((book) => (
              <div key={book.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition">
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{book.title}</h3>
                  <p className="text-sm text-gray-600">{book.author}</p>
                  <span className="inline-block mt-1 px-2 py-1 text-xs bg-blue-50 text-blue-700 rounded">
                    {book.category}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      book.available
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {book.available ? 'Available' : 'Issued'}
                  </span>
                  <button
                    disabled={!book.available}
                    className={`px-4 py-2 rounded-lg transition ${
                      book.available
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    Issue
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
