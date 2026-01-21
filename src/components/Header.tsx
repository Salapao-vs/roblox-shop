'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-primary-700">Roblox2 Shop</h1>
            <p className="text-xs text-gray-600 ml-2">FiveM Products</p>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-700 font-medium hover:text-primary-600 transition">
              🏠 หน้าหลัก
            </Link>
            <Link href="/shop" className="text-gray-700 font-medium hover:text-primary-600 transition">
              🛍️ สินค้าทั่วไป
            </Link>
            <Link href="/topup" className="text-gray-700 font-medium hover:text-primary-600 transition">
              💳 เติมเงิน
            </Link>
            <Link href="/contact" className="text-gray-700 font-medium hover:text-primary-600 transition">
              📞 ติดต่อเรา
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition"
          >
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden mt-4 border-t border-gray-200 pt-4 space-y-2">
            <Link href="/" className="block text-gray-700 hover:text-primary-600 transition py-2 font-medium">
              🏠 หน้าหลัก
            </Link>
            <Link href="/shop" className="block text-gray-700 hover:text-primary-600 transition py-2 font-medium">
              🛍️ สินค้าทั่วไป
            </Link>
            <Link href="/topup" className="block text-gray-700 hover:text-primary-600 transition py-2 font-medium">
              💳 เติมเงิน
            </Link>
            <Link href="/contact" className="block text-gray-700 hover:text-primary-600 transition py-2 font-medium">
              📞 ติดต่อเรา
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
