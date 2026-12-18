import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { RosterPage } from './pages/RosterPage';
import { StudentDetailPage } from './pages/StudentDetailPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RosterPage />} />
        <Route path="/student/:slug" element={<StudentDetailPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
