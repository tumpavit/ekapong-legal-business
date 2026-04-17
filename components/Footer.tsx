import { Scale, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <Scale className="w-5 h-5 text-black" />
              </div>
              <div>
                <p className="text-white font-bold leading-tight">เอกพงษ์ ลีเกิล</p>
                <p className="text-gray-400 text-sm">แอนด์ บิสซิเนส</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              บริษัท เอกพงษ์ ลีเกิล แอนด์ บิสซิเนส จำกัด สำนักงานกฎหมายและที่ปรึกษาธุรกิจ
              พร้อมให้บริการด้วยความซื่อสัตย์และมืออาชีพ
            </p>
            <div className="space-y-2">
              <a
                href="tel:0688701777"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                068-870-1777
              </a>
              <a
                href="mailto:Ekapong.lawfirm@gmail.com"
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                Ekapong.lawfirm@gmail.com
              </a>
              <div className="flex items-start gap-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>87 หมู่บ้านฟ้าหลวงวิลล์ 2 ซอยปุณณวิถี 52 ถนนสุขุมวิท 101 แขวงบางจาก เขตพระโขนง กรุงเทพมหานคร 10260</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5">ลิงก์ด่วน</h4>
            <ul className="space-y-3">
              {[
                { label: 'หน้าแรก', href: '#home' },
                { label: 'บริการของเรา', href: '#services' },
                { label: 'เกี่ยวกับเรา', href: '#about' },
                { label: 'ทีมงาน', href: '#team' },
                { label: 'ติดต่อเรา', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-5">บริการหลัก</h4>
            <ul className="space-y-3">
              {[
                'คดีแพ่งและอาญา',
                'จดทะเบียนบริษัท',
                'ร่างสัญญา',
                'ที่ปรึกษาธุรกิจ',
                'คดีที่ดิน',
                'กฎหมายแรงงาน',
                'คดีมรดก',
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {year} บริษัท เอกพงษ์ ลีเกิล แอนด์ บิสซิเนส จำกัด สงวนลิขสิทธิ์
          </p>
          <p className="text-gray-600 text-xs">
            เลขทะเบียนนิติบุคคล: 0105567054059
          </p>
        </div>
      </div>
    </footer>
  )
}
