'use client';

import Link from 'next/link';
import { useState } from 'react';
import Modal from './Modal';

export default function Hero() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isTopupOpen, setIsTopupOpen] = useState(false);

  return (
    <>
      <section className="bg-white py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Roblox2 Shop
              </h2>
              <p className="text-gray-600 max-w-md">
                บริการ Reshade / Cmd อาวุธต่างๆ FiveM บริการ 24 ชม.
              </p>
            </div>
            <div className="hidden md:flex gap-3">
              <button
                onClick={() => setIsContactOpen(true)}
                className="px-6 py-2 border-2 border-primary-600 text-primary-600 font-medium rounded hover:bg-primary-50 transition"
              >
                ติดต่อเรา
              </button>
              <button
                onClick={() => setIsTopupOpen(true)}
                className="px-6 py-2 border-2 border-primary-600 text-primary-600 font-medium rounded hover:bg-primary-50 transition"
              >
                เติมเงิน
              </button>
              <Link href="/shop" className="px-6 py-2 bg-primary-600 text-white font-medium rounded hover:bg-primary-700 transition">
                เลือกซื้อสินค้า
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Modal */}
      <Modal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        title="ติดต่อเรา"
      >
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">ข้อมูลติดต่อ</h3>
            <p className="text-gray-600 mb-4">
              สำหรับการติดต่อเรา สามารถทำได้ผ่านช่องทางต่อไปนี้:
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-2xl">💬</span>
                <div>
                  <p className="font-medium text-gray-900">Discord</p>
                  <a
                    href="https://discord.gg/rexzy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 transition"
                  >
                    discord.gg/rexzy
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="font-medium text-gray-900">Email</p>
                  <a
                    href="mailto:support@roblox2shop.com"
                    className="text-primary-600 hover:text-primary-700 transition"
                  >
                    support@roblox2shop.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="text-2xl">⏰</span>
                <div>
                  <p className="font-medium text-gray-900">เวลาบริการ</p>
                  <p className="text-gray-600">24 ชั่วโมง ทั้งวัน ทั้งปี</p>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-6">
            <button
              onClick={() => setIsContactOpen(false)}
              className="w-full bg-primary-600 text-white font-bold py-2 rounded-lg hover:bg-primary-700 transition"
            >
              ปิด
            </button>
          </div>
        </div>
      </Modal>

      {/* Topup Modal */}
      <Modal
        isOpen={isTopupOpen}
        onClose={() => setIsTopupOpen(false)}
        title="เติมเงิน"
      >
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">เลือกวิธีการเติมเงิน</h3>
            <div className="space-y-3">
              <button className="w-full p-4 border-2 border-primary-300 rounded-lg hover:bg-primary-50 transition text-left">
                <div className="font-bold text-primary-700 mb-1">💳 ธนาคาร</div>
                <p className="text-sm text-gray-600">โอนเงินจากบัญชีธนาคาร</p>
              </button>
              <button className="w-full p-4 border-2 border-primary-300 rounded-lg hover:bg-primary-50 transition text-left">
                <div className="font-bold text-primary-700 mb-1">📱 PromptPay</div>
                <p className="text-sm text-gray-600">ชำระผ่าน PromptPay (QR Code)</p>
              </button>
              <button className="w-full p-4 border-2 border-primary-300 rounded-lg hover:bg-primary-50 transition text-left">
                <div className="font-bold text-primary-700 mb-1">💰 บัตรเครดิต</div>
                <p className="text-sm text-gray-600">ชำระด้วยบัตรเครดิต / เดบิต</p>
              </button>
              <button className="w-full p-4 border-2 border-primary-300 rounded-lg hover:bg-primary-50 transition text-left">
                <div className="font-bold text-primary-700 mb-1">🎁 TrueWallet</div>
                <p className="text-sm text-gray-600">เติมผ่าน TrueWallet</p>
              </button>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-6">
            <button
              onClick={() => setIsTopupOpen(false)}
              className="w-full bg-primary-600 text-white font-bold py-2 rounded-lg hover:bg-primary-700 transition"
            >
              ปิด
            </button>
          </div>
        </div>
      </Modal>
    </>
  );
}
