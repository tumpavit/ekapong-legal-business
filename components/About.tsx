import { CheckCircle, Award, Target, Eye } from 'lucide-react'

const values = [
  {
    icon: CheckCircle,
    title: 'ซื่อสัตย์และโปร่งใส',
    description: 'ดำเนินงานด้วยความซื่อสัตย์ โปร่งใส และจริยธรรมทางวิชาชีพ',
  },
  {
    icon: Award,
    title: 'ความเชี่ยวชาญ',
    description: 'ทีมทนายความที่มีประสบการณ์และความเชี่ยวชาญเฉพาะด้าน',
  },
  {
    icon: Target,
    title: 'มุ่งผลสำเร็จ',
    description: 'ทุ่มเทเพื่อผลลัพธ์ที่ดีที่สุดให้กับลูกค้าทุกราย',
  },
  {
    icon: Eye,
    title: 'ใส่ใจลูกค้า',
    description: 'ให้ความสำคัญกับความต้องการและปัญหาของลูกค้าเป็นอันดับแรก',
  },
]

const team = [
  {
    name: 'ทนายความเอกพงษ์',
    position: 'ผู้ก่อตั้งและทนายความอาวุโส',
    expertise: 'กฎหมายแพ่ง, กฎหมายธุรกิจ',
    initial: 'อ',
  },
  {
    name: 'ทีมที่ปรึกษาธุรกิจ',
    position: 'ที่ปรึกษาด้านธุรกิจ',
    expertise: 'จดทะเบียนบริษัท, ที่ปรึกษาองค์กร',
    initial: 'ท',
  },
  {
    name: 'ทีมกฎหมายอาญา',
    position: 'ทนายความด้านอาญา',
    expertise: 'คดีอาญา, คดีละเมิด',
    initial: 'ก',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-gray-400 text-sm font-medium tracking-[0.3em] uppercase mb-3">
            About Us
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            เกี่ยวกับเรา
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-white" />
            <div className="w-2 h-2 bg-white rounded-full" />
            <div className="h-px w-12 bg-white" />
          </div>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              สำนักงานกฎหมายที่คุณไว้วางใจได้
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              บริษัท เอกพงษ์ ลีเกิล แอนด์ บิสซิเนส จำกัด ก่อตั้งขึ้นด้วยความมุ่งมั่นที่จะให้บริการ
              ด้านกฎหมายและธุรกิจอย่างมืออาชีพ ด้วยทีมทนายความที่มีประสบการณ์และความเชี่ยวชาญ
              เราพร้อมดูแลและให้คำปรึกษาในทุกปัญหาทางกฎหมาย
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              เราเชื่อมั่นว่าทุกคนสมควรได้รับการปกป้องทางกฎหมายอย่างเป็นธรรม
              และเราพร้อมที่จะเป็นพันธมิตรทางกฎหมายที่ดีที่สุดของท่าน
            </p>
            {/* Company info */}
            <div className="border border-white/20 rounded-2xl p-6 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-gray-400 text-sm w-36 shrink-0">เลขทะเบียน</span>
                <span className="text-white text-sm font-medium">0105567054059</span>
              </div>
              <div className="border-t border-white/10" />
              <div className="flex items-start gap-3">
                <span className="text-gray-400 text-sm w-36 shrink-0">ประเภทกิจการ</span>
                <span className="text-white text-sm font-medium">
                  บริษัทจำกัด (สำนักงานใหญ่)
                </span>
              </div>
              <div className="border-t border-white/10" />
              <div className="flex items-start gap-3">
                <span className="text-gray-400 text-sm w-36 shrink-0">ที่ตั้ง</span>
                <span className="text-white text-sm font-medium">
                  พระโขนง กรุงเทพมหานคร
                </span>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={index}
                  className="p-6 border border-white/10 rounded-2xl hover:border-white/30 transition-colors"
                >
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-black" />
                  </div>
                  <h4 className="text-white font-bold mb-2">{value.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                </div>
              )
            })}
          </div>
        </div>

        {/* Team Section */}
        <div id="team">
          <div className="text-center mb-12">
            <p className="text-gray-400 text-sm font-medium tracking-[0.3em] uppercase mb-3">
              Our Team
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">ทีมผู้เชี่ยวชาญของเรา</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="p-8 border border-white/10 rounded-2xl text-center hover:border-white/30 hover:bg-white/5 transition-all duration-300"
              >
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-5">
                  <span className="text-black text-3xl font-bold">{member.initial}</span>
                </div>
                <h4 className="text-white font-bold text-lg mb-1">{member.name}</h4>
                <p className="text-gray-400 text-sm mb-3">{member.position}</p>
                <span className="inline-block px-3 py-1 bg-white/10 text-gray-300 text-xs rounded-full">
                  {member.expertise}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
