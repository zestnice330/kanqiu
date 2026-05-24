import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { ToastContainer } from './Toast';
import { useUIStore } from '@/stores/uiStore';

export function Layout() {
  const { toasts, removeToast } = useUIStore();

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark">
      <Header />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 px-4 py-4 pb-20 lg:pb-4">
          <Outlet />
        </main>
      </div>
      <BottomNav />
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
