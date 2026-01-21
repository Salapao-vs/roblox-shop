export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary-400">Roblox2 Shop</h3>
            <p className="text-gray-400">
              บริการ Reshade / Cmd อาวุธต่างๆ FiveM บริการ 24 ชม.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h4 className="font-bold mb-4 text-primary-400">เมนูหลัก</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/" className="hover:text-primary-400 transition">หน้าหลัก</a></li>
              <li><a href="/shop" className="hover:text-primary-400 transition">สินค้าทั่วไป</a></li>
              <li><a href="/topup" className="hover:text-primary-400 transition">เติมเงิน</a></li>
              <li><a href="/contact" className="hover:text-primary-400 transition">ติดต่อเรา</a></li>
            </ul>
          </div>

          {/* History */}
          <div>
            <h4 className="font-bold mb-4 text-primary-400">ประวัติต่างๆ</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary-400 transition">ประวัติการซื้อสินค้า</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">ประวัติการเล่นมินิเกม</a></li>
              <li><a href="#" className="hover:text-primary-400 transition">ประวัติการเติมเงิน</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-primary-400">ติดต่อเรา</h4>
            <p className="text-gray-400 mb-4">
              มีปัญหาหรือต้องการความช่วยเหลือ?
            </p>
            <a href="https://discord.gg" className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded transition">
              Discord
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Roblox2 Shop. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">
              Powered by Rexzy Studio
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
