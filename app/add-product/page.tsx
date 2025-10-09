import Sidebar from '@/components/sidebar';
import { createProduct } from '@/lib/actions/products';
// import { getCurrentUser } from '@/lib/auth';
import Link from 'next/link';

export default async function AddProductPage() {
  // const user = await getCurrentUser();
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/add-product" />
      <main className="ml-64 p-8">
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Add Product
              </h1>
              <p className="text-sm text-gray-500">
                Add a new product to your inventory
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-2xl">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <form className="space-y-6" action={createProduct}>
              {/* Product Name */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  htmlFor="name"
                >
                  Product Name *
                </label>
                <input
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder="Enter Product Name"
                />
              </div>
              {/* Quantity and Price */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-2"
                    htmlFor="quantity"
                  >
                    Quantity *
                  </label>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                    type="number"
                    id="quantity"
                    name="quantity"
                    min="0"
                    required
                    placeholder="0"
                  />
                </div>

                <div>
                  <label
                    className="block text-sm font-medium text-gray-700 mb-2"
                    htmlFor="price"
                  >
                    Price *
                  </label>
                  <input
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                    type="number"
                    id="price"
                    name="price"
                    step="0.01"
                    min="0"
                    required
                    placeholder="0.0"
                  />
                </div>
              </div>
              {/* SKU */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  htmlFor="sku"
                >
                  SKU (optional)
                </label>
                <input
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                  type="text"
                  id="sku"
                  name="sku"
                  placeholder="Enter SKU"
                />
              </div>
              {/* Low Stock At */}
              <div>
                <label
                  className="block text-sm font-medium text-gray-700 mb-2"
                  htmlFor="lowStockAt"
                >
                  Low Stock At (optional)
                </label>
                <input
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-transparent"
                  type="number"
                  id="lowStockAt"
                  name="lowStockAt"
                  min="0"
                  placeholder="Enter low stock threshold"
                />
              </div>
              {/* Submit Button */}
              <div className="flex items-center justify-between gap-4">
                <button
                  className="px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-500 cursor-pointer"
                  type="submit"
                >
                  Add Product
                </button>
                <Link
                  className="px-6 py-3 bg-gray-600 text-white font-semibold rounded-lg hover:bg-gray-500 cursor-pointer"
                  href="/inventory"
                >
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
