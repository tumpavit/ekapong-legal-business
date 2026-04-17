'use client'

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

const contactInfo = [
  {
    icon: MapPin,
    title: 'ที่อยู่สำนักงานใหญ่',
    details: [
      '87 หมู่บ้านฟ้าหลวงวิลล์ 2',
      'ซอยปุณณวิถี 52 ถนนสุขุมวิท 101',
      'แขวงบางจาก เขตพระโขนง',
      'กรุงเทพมหานคร 10260',
    ],
  },
  {
    icon: Phone,
    title: 'โทรศัพท์',
    details: ['068-870-1777'],
    link: 'tel:0688701777',
  },
  {
    icon: Mail,
    title: 'อีเมล',
    details: ['Ekapong.lawfirm@gmail.com'],
    link: 'mailto:Ekapong.lawfirm@gmail.com',
  },
  {
    icon: Clock,
    title: 'เวลาทำการ',
    details: ['จันทร์ – ศุกร์: 09:00 – 18:00', 'เสาร์: 09:00 – 13:00', 'อาทิตย์: ปิดทำการ'],
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', email: '', service: '', message: '' })

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // In a real app, you would send the form data to an API here
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-gray-500 text-sm font-medium tracking-[0.3em] uppercase mb-3">
            Contact Us
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">
            ติดต่อเรา
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-black" />
            <div className="w-2 h-2 bg-black rounded-full" />
            <div className="h-px w-12 bg-black" />
          </div>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            พร้อมให้คำปรึกษาฟรีครั้งแรก กรุณาติดต่อเราเพื่อนัดหมาย
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-black mb-8">ข้อมูลติดต่อ</h3>
            {contactInfo.map((info, index) => {
              const Icon = info.icon
              return (
                <div key={index} className="flex items-start gap-4 p-5 border border-gray-200 rounded-2xl">
                  <div className="w-11 h-11 bg-black rounded-xl flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-black mb-2">{info.title}</p>
                    {info.link ? (
                      <a
                        href={info.link}
                        className="text-gray-600 hover:text-black transition-colors font-medium"
                      >
                        {info.details[0]}
                      </a>
                    ) : (
                      info.details.map((detail, i) => (
                        <p key={i} className="text-gray-600 text-sm leading-relaxed">
                          {detail}
                        </p>
                      ))
                    )}
                  </div>
                </div>
              )
            })}

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden border border-gray-200 h-48 bg-gray-100 flex items-center justify-center">
              <a
                href="https://maps.google.com/?q=87+ฟ้าหลวงวิลล์2+ซอยปุณณวิถี52+ถนนสุขุมวิท101+พระโขนง+กรุงเทพ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 text-gray-500 hover:text-black transition-colors"
              >
                <MapPin className="w-8 h-8" />
                <span className="text-sm font-medium">คลิกเพื่อเปิดใน Google Maps</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-black rounded-2xl p-8">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-white text-2xl font-bold mb-3">ส่งข้อความสำเร็จ!</h3>
                <p className="text-gray-300 mb-6">
                  เราได้รับข้อความของท่านแล้ว ทีมงานจะติดต่อกลับโดยเร็วที่สุด
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setForm({ name: '', phone: '', email: '', service: '', message: '' })
                  }}
                  className="px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition-colors"
                >
                  ส่งข้อความอีกครั้ง
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-white text-2xl font-bold mb-6">ส่งข้อความหาเรา</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 text-sm mb-1.5">ชื่อ-นามสกุล *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="กรอกชื่อของท่าน"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 text-sm mb-1.5">เบอร์โทรศัพท์ *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="0XX-XXX-XXXX"
                        className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm mb-1.5">อีเมล</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm mb-1.5">บริการที่ต้องการ</label>
                    <select
                      name="service"
                      value={form.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:border-white text-sm appearance-none"
                    >
                      <option value="" className="bg-black">เลือกบริการ</option>
                      <option value="civil" className="bg-black">คดีแพ่ง</option>
                      <option value="criminal" className="bg-black">คดีอาญา</option>
                      <option value="register" className="bg-black">จดทะเบียนบริษัท</option>
                      <option value="contract" className="bg-black">ร่างและตรวจสอบสัญญา</option>
                      <option value="consulting" className="bg-black">ที่ปรึกษาธุรกิจ</option>
                      <option value="property" className="bg-black">คดีที่ดินและอสังหาริมทรัพย์</option>
                      <option value="labor" className="bg-black">กฎหมายแรงงาน</option>
                      <option value="inheritance" className="bg-black">คดีมรดก</option>
                      <option value="other" className="bg-black">อื่นๆ</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-300 text-sm mb-1.5">รายละเอียด *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      placeholder="กรุณาอธิบายปัญหาหรือความต้องการของท่านโดยย่อ..."
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-white text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-4 bg-white text-black font-semibold rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    ส่งข้อความ
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
