import {
  FileText,
  Building2,
  Briefcase,
  Shield,
  Users,
  Home,
  Scale,
  Landmark,
} from 'lucide-react'

const services = [
  {
    icon: Scale,
    title: 'คดีแพ่ง',
    description:
      'ให้คำปรึกษาและว่าคดีแพ่งทุกประเภท เช่น คดีสัญญา คดีละเมิด คดีทรัพย์สิน เพื่อปกป้องสิทธิของท่าน',
  },
  {
    icon: Shield,
    title: 'คดีอาญา',
    description:
      'ว่าความในคดีอาญา ทั้งฝ่ายโจทก์และจำเลย ด้วยทีมทนายที่มีประสบการณ์สูงในกระบวนการยุติธรรม',
  },
  {
    icon: Building2,
    title: 'จดทะเบียนบริษัท',
    description:
      'บริการจดทะเบียนจัดตั้งบริษัท ห้างหุ้นส่วน และธุรกิจทุกรูปแบบ รวมถึงการแก้ไขเปลี่ยนแปลงข้อมูลนิติบุคคล',
  },
  {
    icon: FileText,
    title: 'ร่างและตรวจสอบสัญญา',
    description:
      'ร่าง ตรวจสอบ และให้คำแนะนำสัญญาทางธุรกิจทุกประเภท เพื่อปกป้องผลประโยชน์ขององค์กรท่าน',
  },
  {
    icon: Briefcase,
    title: 'ที่ปรึกษาธุรกิจ',
    description:
      'ให้คำปรึกษาด้านกฎหมายธุรกิจ การควบรวมกิจการ การลงทุน และนโยบายองค์กรอย่างครบวงจร',
  },
  {
    icon: Home,
    title: 'คดีที่ดินและอสังหาริมทรัพย์',
    description:
      'ดูแลคดีข้อพิพาทที่ดิน โอนกรรมสิทธิ์ จดจำนอง และการทำนิติกรรมเกี่ยวกับอสังหาริมทรัพย์',
  },
  {
    icon: Users,
    title: 'กฎหมายแรงงาน',
    description:
      'ให้คำปรึกษาด้านกฎหมายแรงงาน สัญญาจ้างงาน การเลิกจ้าง และข้อพิพาทแรงงานสัมพันธ์',
  },
  {
    icon: Landmark,
    title: 'คดีมรดก',
    description:
      'ดำเนินการด้านมรดก การจัดการทรัพย์มรดก พินัยกรรม และข้อพิพาทเรื่องมรดกทุกรูปแบบ',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-sm font-medium tracking-[0.3em] uppercase mb-3">
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">
            บริการของเรา
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-black" />
            <div className="w-2 h-2 bg-black rounded-full" />
            <div className="h-px w-12 bg-black" />
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            เราให้บริการด้านกฎหมายและธุรกิจอย่างครบวงจร ด้วยทีมผู้เชี่ยวชาญที่พร้อมดูแลท่าน
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="group p-6 border border-gray-200 rounded-2xl hover:border-black hover:bg-black transition-all duration-300 cursor-pointer"
              >
                <div className="w-12 h-12 bg-black group-hover:bg-white rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-white group-hover:text-black transition-colors duration-300" />
                </div>
                <h3 className="text-black group-hover:text-white font-bold text-lg mb-3 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-500 group-hover:text-gray-300 text-sm leading-relaxed transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white font-semibold rounded-full hover:bg-gray-800 transition-colors"
          >
            สอบถามบริการทั้งหมด
          </a>
        </div>
      </div>
    </section>
  )
}
