import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <div className="text-6xl font-bold text-gray-200 dark:text-gray-700">404</div>
      <h1 className="text-lg font-bold">页面未找到</h1>
      <p className="text-sm text-gray-500">你访问的页面不存在或已被移除</p>
      <Link to="/" className="btn-primary">
        返回首页
      </Link>
    </div>
  );
}
