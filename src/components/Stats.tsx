export default function Stats() {
  const stats = [
    {
      value: '3,902',
      label: 'ผู้ใช้งาน',
    },
    {
      value: '2,361',
      label: 'สต็อก',
    },
    {
      value: '4,507',
      label: 'ยอดขาย',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 border-b border-gray-200">
      <div className="grid grid-cols-3 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <div className="text-3xl font-bold text-primary-700 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
