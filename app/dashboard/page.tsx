import ProductsChart from '@/components/products-chart';
import Sidebar from '@/components/sidebar';
import { getCurrentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { TrendingUpIcon } from 'lucide-react';

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const userId = user.id;

  const [totalProducts, allProducts, lowStock] = await Promise.all([
    prisma.product.count({ where: { userId } }),
    prisma.product.findMany({
      where: { userId },
      select: { price: true, quantity: true, createdAt: true },
    }),
    prisma.product.count({
      where: {
        userId,
        lowStockAt: { not: null },
        quantity: { lte: 5 },
      },
    }),
  ]);

  const totalValue = allProducts.reduce(
    (sum, product) => sum + Number(product.price) * Number(product.quantity),
    0
  );

  const recent = await prisma.product.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  const inStockCount = allProducts.filter(
    product => Number(product.quantity) > 5
  ).length;
  const lowStockCount = allProducts.filter(
    product => Number(product.quantity) <= 5 && Number(product.quantity) >= 1
  ).length;
  const outOfStockCount = allProducts.filter(
    product => Number(product.quantity) === 0
  ).length;

  const inStockPercentage =
    totalProducts > 0 ? Math.round((inStockCount / totalProducts) * 100) : 0;
  const lowStockPercentage =
    totalProducts > 0 ? Math.round((lowStockCount / totalProducts) * 100) : 0;
  const outOfStockPercentage =
    totalProducts > 0 ? Math.round((outOfStockCount / totalProducts) * 100) : 0;

  const now = new Date();
  const weeklyProductsData = [];

  for (let i = 11; i >= 0; i--) {
    const weekStart = new Date(now); // copy of today
    weekStart.setDate(weekStart.getDate() - i * 7); // go back i weeks
    weekStart.setHours(0, 0, 0, 0); // set time to start of the day

    const weekEnd = new Date(weekStart); // starts as a copy of weekStart
    weekEnd.setDate(weekEnd.getDate() + 6); // moves to the end of the week
    weekStart.setHours(23, 59, 59, 999); // set the time of the end of the week

    const weekLabel = `${String(weekStart.getMonth() + 1).padStart(
      2,
      '0'
    )}/${String(weekStart.getDate() + 1).padStart(2, '0')}`;

    const weekProducts = allProducts.filter(product => {
      const productDate = new Date(product.createdAt);
      return productDate >= weekStart && productDate <= weekEnd;
    });

    weeklyProductsData.push({
      week: weekLabel,
      products: weekProducts.length,
    });
  }

  // recent.forEach(e => console.log(e));
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/dashboard" />
      <main className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Dashboard
              </h1>
              <p className="text-sm text-gray-500">
                Welcome back! Here is an overview of your inventory
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Key Metrics */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Key Metrics
            </h2>
            <div className="grid grid-cols-3 gap-6 p-10">
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">
                  {totalProducts}
                </div>
                <div className="text-sm text-gray-600">Total Products</div>
                <div className="flex items-center justify-center mt-1">
                  <span className="text-xs text-green-600">
                    +{totalProducts}
                  </span>
                  <TrendingUpIcon className="w-3 h-3 text-green-600 ml-1" />
                </div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">
                  ${Math.floor(totalValue)}
                </div>
                <div className="text-sm text-gray-600">Total Value</div>
                <div className="flex items-center justify-center mt-1">
                  <span className="text-xs text-green-600">
                    +${Math.floor(totalValue)}
                  </span>
                  <TrendingUpIcon className="w-3 h-3 text-green-600 ml-1" />
                </div>
              </div>

              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900">
                  {lowStock}
                </div>
                <div className="text-sm text-gray-600">Low Stock</div>
                <div className="flex items-center justify-center mt-1">
                  <span className="text-xs text-green-600">+{lowStock}</span>
                  <TrendingUpIcon className="w-3 h-3 text-green-600 ml-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Inventory Over Time */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                New products per week
              </h2>
            </div>
            <div className="h-48">
              <ProductsChart data={weeklyProductsData} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Stock Levels */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Stock Levels
              </h2>
            </div>

            <div className="space-y-3">
              {recent.map(product => {
                const stockLevel =
                  product.quantity === 0
                    ? 0
                    : product.quantity <= (product.lowStockAt || 5)
                    ? 1
                    : 2;
                const bgColors = [
                  'bg-red-600',
                  'bg-yellow-600',
                  'bg-green-600',
                ];
                const textColors = [
                  'text-red-600',
                  'text-yellow-600',
                  'text-green-600',
                ];
                return (
                  <div
                    key={product.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-3 h-3 rounded-full ${bgColors[stockLevel]}`}
                      ></div>
                      <span className="text-sm font-medium text-gray-900">
                        {product.name}
                      </span>
                    </div>
                    <div className={`${textColors[stockLevel]}`}>
                      {product.quantity} units
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Efficiency */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Efficiency
              </h2>
            </div>

            <div className="flex items-center justify-around">
              <div className="relative w-48 h-48 rounded-full flex items-center justify-center">
                {/* Dynamic gradient circle */}
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: `conic-gradient(#9333ea ${inStockPercentage}%, #e5e7eb ${inStockPercentage}%)`,
                  }}
                ></div>

                {/* Inner circle to make it look like a ring */}
                <div className="absolute w-40 h-40 bg-white rounded-full"></div>

                {/* Center text */}
                <div className="text-center z-10">
                  <div className="text-2xl font-bold text-gray-900">
                    {inStockPercentage}%
                  </div>
                  <div className="text-sm text-gray-600">In Stock</div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 items-center justify-around text-gray-600 text-sm ">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-600" />
                <span>In Stock ({inStockPercentage}%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-600" />
                <span>Low Stock ({lowStockPercentage}%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-600" />
                <span>Out of Stock ({outOfStockPercentage}%)</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
