import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Login from './components/Login';
import StudentDashboard from './components/StudentDashboard';
import LibrarianDashboard from './components/LibrarianDashboard';
import BookManagement from './components/BookManagement';
import IssueReturn from './components/IssueReturn';
import DonationPage from './components/DonationPage';
import Reports from './components/Reports';

export default function App() {
  const [userRole, setUserRole] = useState<'student' | 'librarian' | null>(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login setUserRole={setUserRole} />} />
        <Route
          path="/student/*"
          element={userRole === 'student' ? <StudentDashboard /> : <Navigate to="/" />}
        />
        <Route
          path="/librarian/*"
          element={userRole === 'librarian' ? <LibrarianDashboard /> : <Navigate to="/" />}
        >
          <Route index element={<Navigate to="/librarian/dashboard" />} />
          <Route path="dashboard" element={<Reports />} />
          <Route path="books" element={<BookManagement />} />
          <Route path="issue-return" element={<IssueReturn />} />
          <Route path="donations" element={<DonationPage role="librarian" />} />
          <Route path="reports" element={<Reports />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
