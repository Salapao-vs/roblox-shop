# 🖼️ คู่มือแก้ไขรูปภาพ

เว็บไซต์ปัจจุบันใช้ Emoji เป็นยึดตำแหน่งสำหรับรูปภาพสินค้า ต่อไปนี้คือวิธีแก้ไข:

## 1. Hero Section (src/components/Hero.tsx)

**ปัจจุบัน:**
```tsx
<span className="text-7xl mb-4">🎮</span>
```

**เปลี่ยนเป็น:**
```tsx
import Image from 'next/image';

<Image 
  src="/images/hero-banner.jpg" 
  alt="Hero Banner" 
  width={500} 
  height={400}
  className="rounded-lg"
/>
```

---

## 2. Product Cards (src/components/FeaturedProducts.tsx)

**ปัจจุบัน:**
```tsx
<span className="text-6xl">{product.image}</span>
```

**เปลี่ยนเป็น:**
```tsx
import Image from 'next/image';

<Image 
  src={product.imageUrl} 
  alt={product.name} 
  width={400} 
  height={300}
  className="w-full h-48 object-cover"
/>
```

---

## 3. สร้างโฟลเดอร์ public

ในโปรเจค root ให้สร้างโฟลเดอร์:
```
public/
├── images/
│   ├── hero-banner.jpg
│   ├── product-1.jpg
│   ├── product-2.jpg
│   └── ...
└── icons/
    └── ...
```

---

## 4. อัปเดต Product Data

แก้ไขที่ `src/components/FeaturedProducts.tsx`:

```tsx
const products = [
  {
    id: 1,
    name: 'CMD WEAPON FULL FUNCTION V.5',
    price: 499,
    imageUrl: '/images/cmd-weapon-full.jpg',  // ← เพิ่มบรรทัดนี้
    // ... rest
  },
  // ...
];
```

---

## 5. ตัวอย่างรูปภาพที่แนะนำ

- **ขนาดรูป**: 1200x800px (Hero), 400x300px (Product)
- **รูปแบบ**: JPG, PNG, WebP
- **ที่มา**: สามารถใช้จาก Unsplash, Pexels, Pixabay

---

## 6. ใช้ Next.js Image Optimization

```tsx
import Image from 'next/image';

<Image 
  src="/images/product.jpg" 
  alt="Product" 
  width={400}
  height={300}
  priority          // โหลดรูปก่อน
  placeholder="blur" // Blur effect ขณะโหลด
/>
```

---

## 7. Category Images (Optional)

ถ้าต้องการเพิ่มรูปหมวดหมู่ ให้แก้ไข `src/components/ProductCategories.tsx`:

```tsx
const categories = [
  {
    id: 1,
    name: 'RESHADE FiveM',
    image: '/images/category-reshade.jpg',
    // ...
  },
  // ...
];
```

และแสดงในเทมเพลต:

```tsx
<Image 
  src={category.image} 
  alt={category.name}
  fill
  className="object-cover"
/>
```

---

## 📝 หมายเหตุสำคัญ

1. **ขนาดรูป** - ควรใกล้ เพื่อให้โหลดเร็ว
2. **Format** - ใช้ WebP สำหรับ Modern Browsers
3. **alt text** - เพื่อ SEO และ Accessibility
4. **Lazy Loading** - Next.js ตั้งค่าเป็น default

---

**เสร็จแล้ว! 🎉**
