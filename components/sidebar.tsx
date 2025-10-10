import { UserButton } from '@stackframe/stack';
import { BarChart3, Package, Plus, Settings } from 'lucide-react';
import Link from 'next/link';

export default function Sidebar({
  currentPath = '/dashboard',
}: {
  currentPath: string;
}) {
  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Package },
    { name: 'Inventory', href: '/inventory', icon: BarChart3 },
    { name: 'Add Product', href: '/add-product', icon: Plus },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];
  return (
    <div className="fixed left-0 top-0 bg-gray-900 text-white w-64 min-h-screen p-6 z-50">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="w-7 h-7" />
          <span className="text-lg font-semibold">Inventarium</span>
        </div>
      </div>

      <nav className="space-y-1">
        <div className="text-sm font-semibold text-gray-400 uppercase">
          Inventory
        </div>

        {navigation.map((item, key) => {
          const IconComponent = item.icon;
          const isActive = currentPath === item.href;
          return (
            <Link
              className={`flex items-center gap-3 p-3 rounded-lg ${
                isActive
                  ? 'bg-purple-100 text-gray-800'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
              href={item.href}
              key={key}
            >
              <IconComponent className="w-5 h-5" />
              <span className="text-sm">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-10 left-0 right-0 p-6 borter-t border-gray-700 cursor-pointer">
        <div className="flex items-center justify-between">
          <UserButton showUserInfo />
        </div>
      </div>

      <p className="text-xs absolute bottom-0 left-0 right-0 px-6 py-2 text-gray-700">
        &copy; {new Date().getFullYear()} built by{' '}
        <Link
          className="hover:text-gray-600"
          target="_blank"
          href="https://portfolio-davut-simsek.vercel.app/"
        >
          Davut Simsek
        </Link>
      </p>
    </div>
  );
}
