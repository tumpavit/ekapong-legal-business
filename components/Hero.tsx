import { Scale, ArrowDown } from 'lucide-react'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden pt-20 md:pt-24"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              #ffffff 0px,
              #ffffff 1px,
              transparent 1px,
              transparent 60px
            )`,
          }}
        />
      </div>

      {/* Decorative circles */}
      <div className="absolute top-1/4 left-10 w-64 h-64 border border-white/10 rounded-full" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 border border-white/5 rounded-full" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl">
            <Scale className="w-10 h-10 text-black" />
          </div>
        </div>

        {/* Tagline */}
        <p className="text-gray-400 text-sm sm:text-base font-medium tracking-[0.3em] uppercase mb-4">
          Legal & Business Solutions
        </p>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
          เอกพงษ์ ลีเกิล
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-300 mb-6">
          แอนด์ บิสซิเนส
        </h2>

        {/* Divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px w-16 bg-white/30" />
          <div className="w-2 h-2 bg-white rounded-full" />
          <div className="h-px w-16 bg-white/30" />
        </div>

        {/* Description */}
        <p className="text-gray-300 text-lg sm:text-xl leading-relaxed max-w-3xl mx-auto mb-12">
          สำนักงานกฎหมายและที่ปรึกษาธุรกิจครบวงจร ด้วยประสบการณ์และความเชี่ยวชาญ
          เราพร้อมให้บริการด้านกฎหมายเพื่อปกป้องสิทธิและผลประโยชน์ของท่าน
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-4 bg-white text-black font-semibold text-lg rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105 shadow-lg"
          >
            ปรึกษาทนายฟรี
          </a>
          <a
            href="#services"
            className="px-8 py-4 border-2 border-white text-white font-semibold text-lg rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            บริการของเรา
          </a>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-3 gap-8 border-t border-white/20 pt-10">
          {[
            { value: '10+', label: 'ปีประสบการณ์' },
            { value: '500+', label: 'คดีที่สำเร็จ' },
            { value: '1,000+', label: 'ลูกค้าที่ไว้วางใจ' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl sm:text-4xl font-bold text-white">{stat.value}</p>
              <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ArrowDown className="w-6 h-6" />
      </a>
    </section>
  )
}
