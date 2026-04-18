import { useEffect } from 'react';
import Header from './components/Header';
import Board from './components/Board';
import Sidebar from './components/Sidebar';
import useBoardStore from './store/useBoardStore';

export default function App() {
  const sidebarOpen = useBoardStore((s) => s.sidebarOpen);
  const initActiveProject = useBoardStore((s) => s.initActiveProject);
  const theme = useBoardStore((s) => s.theme);

  useEffect(() => {
    initActiveProject();
  }, [initActiveProject]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div
        className="flex-1 flex flex-col min-h-screen transition-all duration-300"
        style={{ marginLeft: sidebarOpen ? '280px' : '60px' }}
      >
        <Header />
        <Board />
      </div>
    </div>
  );
}
