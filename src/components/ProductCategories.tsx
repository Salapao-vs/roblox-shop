'use client';

import Link from 'next/link';
import { useState } from 'react';
import Modal from './Modal';

const categories = [
  {
    id: 1,
    name: 'RESHADE FiveM',
    count: 56,
    price: '39 - 89',
  },
  {
    id: 2,
    name: 'CMD FiveM by Windxten',
    count: 4,
    price: '199 - 599',
  },
  {
    id: 3,
    name: 'Boost FPS / Setting Graphics',
    count: 3,
    price: '79 - 199',
  },
];

export default function ProductCategories() {
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[0] | null>(null);

  return (
    <>
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">สินค้าทั่วไป</h2>
          <Link href="/shop" className="text-primary-600 hover:text-primary-700 text-sm font-medium transition">
            ดูเพิ่มเติม →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((category) => (
            <div key={category.id}>
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg p-6 text-white cursor-pointer hover:shadow-lg transition h-40 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-base mb-1">{category.name}</h3>
                  <p className="text-xs text-white text-opacity-90">
                    {category.count} หมวดหมู่ • {category.count} สินค้า
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs text-white text-opacity-75 mb-1">ราคา</p>
                    <p className="font-bold text-sm">{category.price}</p>
                  </div>
                  <button 
                    onClick={() => setSelectedCategory(category)}
                    className="bg-white text-primary-700 font-bold py-1 px-3 rounded text-sm hover:bg-gray-100 transition"
                  >
                    ดูรายละเอียด
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Category Modal */}
      <Modal
        isOpen={!!selectedCategory}
        onClose={() => setSelectedCategory(null)}
        title={selectedCategory?.name || ''}
      >
        {selectedCategory && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">รายละเอียดหมวดหมู่</h3>
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">จำนวนสินค้า</p>
                  <p className="text-2xl font-bold text-primary-700">{selectedCategory.count} ชิ้น</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">ช่วงราคา</p>
                  <p className="text-2xl font-bold text-primary-700">{selectedCategory.price}฿</p>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-200 pt-6 space-y-3">
              <Link
                href="/shop"
                className="block w-full text-center bg-primary-600 text-white font-bold py-2 rounded-lg hover:bg-primary-700 transition"
              >
                ดูสินค้าทั้งหมด
              </Link>
              <button
                onClick={() => setSelectedCategory(null)}
                className="w-full border-2 border-primary-600 text-primary-600 font-bold py-2 rounded-lg hover:bg-primary-50 transition"
              >
                ปิด
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
