'use client';

import { useState } from 'react';
import Modal from './Modal';

const products = [
  {
    id: 1,
    name: 'CMD WEAPON FULL FUNCTION V.5',
    price: 499,
    originalPrice: null,
    stock: 0,
    image: '🎮',
    badge: 'สินค้าหมด',
  },
  {
    id: 2,
    name: 'CMD WINDXTEN V.3',
    price: 395.33,
    originalPrice: 599,
    discount: 34,
    stock: 1,
    image: '⚙️',
  },
  {
    id: 3,
    name: 'CMD WEAPON ULTRA V.4',
    price: 399,
    originalPrice: null,
    stock: 5,
    image: '🔫',
  },
  {
    id: 4,
    name: 'Setting ภาพ Undefined',
    price: 79,
    originalPrice: null,
    stock: 1,
    image: '🖼️',
  },
  {
    id: 5,
    name: 'Reshade 6.6_V3',
    price: 55,
    originalPrice: null,
    stock: 10,
    image: '✨',
  },
  {
    id: 6,
    name: 'CMD Advanced v2',
    price: 499,
    originalPrice: 699,
    discount: 29,
    stock: 3,
    image: '💎',
  },
];

export default function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);
  
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 py-8 mb-16">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">สินค้าแนะนำสำหรับคุณ</h2>
          <p className="text-primary-600 text-sm font-medium">ดูเพิ่มเติม →</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedProduct(product)}
              className="bg-white rounded border border-gray-200 hover:shadow-md transition overflow-hidden cursor-pointer h-full flex flex-col"
            >
              {/* Image */}
              <div className="relative bg-gradient-to-br from-primary-100 to-primary-50 h-40 flex items-center justify-center overflow-hidden">
                <span className="text-5xl">{product.image}</span>

                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                    {product.badge}
                  </div>
                )}

                {/* Discount */}
                {product.discount && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                    -{product.discount}%
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-gray-600 mb-1 line-clamp-1">{product.name}</p>
                </div>

                {/* Footer */}
                <div className="border-t border-gray-200 pt-2">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-lg font-bold text-primary-700">
                      {product.price}฿
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-500 line-through">
                        {product.originalPrice}฿
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    {product.stock > 0 ? (
                      <>
                        <p className="text-xs text-gray-600">
                          คงเหลือ {product.stock} ชิ้น
                        </p>
                        <button
                          className="w-full bg-primary-600 text-white font-bold py-1 text-sm rounded hover:bg-primary-700 transition"
                        >
                          สั่งซื้อ
                        </button>
                      </>
                    ) : (
                      <button className="w-full bg-gray-300 text-gray-600 font-bold py-1 text-sm rounded cursor-not-allowed">
                        สินค้าหมด
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Product Modal */}
      <Modal
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        title={selectedProduct?.name || ''}
      >
        {selectedProduct && (
          <div className="space-y-6">
            <div className="p-6 bg-gray-50 rounded-lg flex items-center justify-center min-h-[200px]">
              <span className="text-7xl">{selectedProduct.image}</span>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">รายละเอียดสินค้า</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">ราคา:</p>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary-700">{selectedProduct.price}฿</p>
                    {selectedProduct.originalPrice && (
                      <p className="text-sm text-gray-500 line-through">{selectedProduct.originalPrice}฿</p>
                    )}
                  </div>
                </div>
                {selectedProduct.discount && (
                  <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                    <p className="text-red-600 font-bold">ส่วนลด:</p>
                    <p className="text-lg font-bold text-red-600">{selectedProduct.discount}%</p>
                  </div>
                )}
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-gray-600">คงเหลือ:</p>
                  <p className="font-bold text-gray-900">{selectedProduct.stock} ชิ้น</p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6 space-y-3">
              <button className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition text-lg">
                🛒 เพิ่มไปในรถเข็น
              </button>
              <button
                onClick={() => setSelectedProduct(null)}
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
