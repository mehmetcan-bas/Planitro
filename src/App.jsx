import { useEffect } from 'react';
import Header from './components/Header';
import Board from './components/Board';
import Sidebar from './components/Sidebar';
import useBoardStore from './store/useBoardStore';

export default function App() {
  const sidebarOpen = useBoardStore((s) => s.sidebarOpen);
  const initActiveProject = useBoardStore((s) => s.initActiveProject);

  useEffect(() => {
    initActiveProject();
  }, [initActiveProject]);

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
