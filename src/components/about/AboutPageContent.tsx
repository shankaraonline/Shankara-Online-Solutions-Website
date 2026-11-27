"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  CheckCircle2,
  Ear,
  ShieldCheck,
  Handshake,
  Wallet,
  Heart,
  Clock,
  Users,
  Globe,
  Laptop,
  Award,
  TrendingUp,
  Palette,
  Clapperboard,
  SearchCheck,
  ArrowRight,
} from "lucide-react";

const keyHighlights = [
  "We believe in purity in heart, clarity in mind and sincerity in our actions.",
  "Our operations are highly structured, and we deliver services with measurable results.",
  "We believe in holistic approach towards business growth which is long sustainable.",
  "We evaluate your needs and deliver services that truly works. We help you spend less!",
  "We are driven by our values which help us make our clients successful.",
];

const stats = [
  {
    number: "132+",
    label: "Clients Served",
    icon: <Users className="w-5 h-5 text-purple-300" />,
  },
  {
    number: "16",
    label: "Countries",
    icon: <Globe className="w-5 h-5 text-purple-300" />,
  },
  {
    number: "65+",
    label: "Websites Designed",
    icon: <Laptop className="w-5 h-5 text-purple-300" />,
  },
  {
    number: "1,400+",
    label: "People Trained",
    icon: <Award className="w-5 h-5 text-purple-300" />,
  },
];

const values = [
  {
    title: "We Listen to You",
    description:
      "We strive to understand your business goals first. Then all decisions are made with those goals in mind.",
    icon: <Ear className="w-5 h-5 text-purple-600" />,
    bg: "bg-purple-50",
  },
  {
    title: "We Value Integrity",
    description:
      "We believe in sincerity in actions! We work with honesty and we sell only that which works best for your growth.",
    icon: <ShieldCheck className="w-5 h-5 text-indigo-600" />,
    bg: "bg-indigo-50",
  },
  {
    title: "We are Reliable",
    description:
      "We are your extended team. Our work culture ensures you focus on your business goals while we back you with our all-round expertise.",
    icon: <Handshake className="w-5 h-5 text-cyan-600" />,
    bg: "bg-cyan-50",
  },
  {
    title: "We are Cost Effective",
    description:
      "Our offerings give you great value for money. We believe in our clients 'investing' in our services rather than 'spending' on it.",
    icon: <Wallet className="w-5 h-5 text-emerald-600" />,
    bg: "bg-emerald-50",
  },
  {
    title: "We are Committed",
    description:
      "We are devoted, passionate and very particular about the 'WOW' factor. We are committed to provide top quality services.",
    icon: <Heart className="w-5 h-5 text-rose-600" />,
    bg: "bg-rose-50",
  },
  {
    title: "We Deliver On Time",
    description:
      "We commit to work with realistic timelines. This enables us to deliver cost effective services, on time with no compromise in quality.",
    icon: <Clock className="w-5 h-5 text-amber-600" />,
    bg: "bg-amber-50",
  },
];

const allFiveServices = [
  {
    title: "Digital Marketing",
    description:
      "Performance-driven omnichannel campaigns across Social Media, SEO, SEM, Content, and WhatsApp Marketing.",
    href: "/services/digital-marketing",
    icon: <TrendingUp className="w-6 h-6 text-white" />,
    gradient: "from-purple-600 to-indigo-600",
  },
  {
    title: "Consulting",
    description:
      "Strategic clarity, GTM roadmaps, brand positioning, and 1-on-1 growth advisory for founders and teams.",
    href: "/services#consulting",
    icon: <Users className="w-6 h-6 text-white" />,
    gradient: "from-blue-600 to-cyan-600",
  },
  {
    title: "Designing",
    description:
      "Website & UI/UX design, business pitch decks, social media graphics, outdoor marketing, and branding designs.",
    href: "/services#designing",
    icon: <Palette className="w-6 h-6 text-white" />,
    gradient: "from-amber-500 to-orange-500",
  },
  {
    title: "Visual Content Production",
    description:
      "Studio-grade video shoots, reels, 2D & 3D motion graphics, and cinematic post-production that captivates audiences.",
    href: "/services#visual-content",
    icon: <Clapperboard className="w-6 h-6 text-white" />,
    gradient: "from-rose-500 to-pink-600",
  },
  {
    title: "SEO Audit",
    description:
      "Uncover the world of opportunities your website can create with technical, competitor, and on-page SEO audits.",
    href: "/services/seo-audit",
    icon: <SearchCheck className="w-6 h-6 text-white" />,
    gradient: "from-emerald-600 to-teal-600",
  },
];

export const AboutPageContent: React.FC = () => {
  return (
    <div>
      {/* 1. Hero Banner */}
      <section className="relative w-full py-24 lg:py-32 text-white overflow-hidden bg-[#1B003B]">
        <Image
          src="/images/services-hero-bg.jpg"
          alt="About Shankara Online Solutions"
          fill
          priority
          className="object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B003B]/80 via-[#2B005E]/75 to-[#15002E]/95" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-purple-200 text-xs font-black uppercase tracking-widest mb-5 backdrop-blur-sm border border-white/15">
            <Sparkles className="w-3.5 h-3.5 text-purple-300" />
            Shankara Online Solutions
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            About Us
          </h1>
          <p className="text-purple-100/90 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
            We may not claim to be the best digital marketing agency. But
            we&apos;re committed to helping businesses achieve real, measurable
            growth, and that&apos;s what truly matters!
          </p>
        </div>
      </section>

      {/* 2. Our Story, Stats & Key Highlights */}
      <section className="relative w-full py-[60px] bg-white text-slate-900 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Narrative */}
            <div className="lg:col-span-7 space-y-5 text-slate-600 text-sm sm:text-base leading-relaxed">
              <h2 className="text-3xl sm:text-4xl font-black text-[#2B005E] tracking-tight mb-2">
                Unlocking Infinite Possibilities Online
              </h2>
              <p>
                Shankara Online Solutions, based in Bengaluru, is a digital
                marketing firm dedicated to unlocking the infinite possibilities
                for businesses and individuals to thrive in the digital sphere.
                We provide a comprehensive suite of services that include{" "}
                <Link
                  href="/services#designing"
                  className="text-[#2B005E] font-bold underline decoration-purple-300 hover:text-purple-700"
                >
                  Designing
                </Link>
                ,{" "}
                <Link
                  href="/services/digital-marketing"
                  className="text-[#2B005E] font-bold underline decoration-purple-300 hover:text-purple-700"
                >
                  Digital Marketing
                </Link>
                ,{" "}
                <Link
                  href="/services#consulting"
                  className="text-[#2B005E] font-bold underline decoration-purple-300 hover:text-purple-700"
                >
                  Consulting
                </Link>{" "}
                and{" "}
                <Link
                  href="/contact"
                  className="text-[#2B005E] font-bold underline decoration-purple-300 hover:text-purple-700"
                >
                  Digital Marketing Training
                </Link>
                . Our holistic approach enables us to address diverse marketing
                requirements, empowering our clients to successfully achieve
                their business objectives.
              </p>
              <p>
                Marketing has come a very long way over the years. Growing
                technology, disruptive innovations and cost affordability have
                enabled digital marketing activities to gain significant
                importance in the marketing strategy and overall growth of every
                business. Business opportunities on social media platforms are
                looked at more seriously and the value proportion of having a
                website for your business has significantly increased.
              </p>
              <p>
                As we assist businesses in their growth through creative design
                and digital marketing, we also focus on educating, empowering,
                and inspiring individuals eager to learn the secrets of success
                in the digital realm. Our Digital Marketing trainings aim to
                foster entrepreneurial opportunities aligned with their
                passions.
              </p>
              <p>
                The umbrella term &lsquo;
                <Link
                  href="/services/digital-marketing"
                  className="text-[#2B005E] font-bold underline decoration-purple-300 hover:text-purple-700"
                >
                  digital marketing
                </Link>
                &rsquo; gives plenty of opportunities to explore on the
                internet. It never works in a &lsquo;one size fits all&rsquo;
                way. Services offered here at Shankara Online Solutions help our
                partners and clients scale their business to the next level with
                great value for money.
              </p>
            </div>

            {/* Right: Stats Bento + Key Highlights */}
            <div className="lg:col-span-5 space-y-6">
              {/* Stats Bento */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-6 rounded-3xl bg-gradient-to-br from-[#2B005E] to-[#450C7D] text-white text-center shadow-lg relative overflow-hidden group"
                  >
                    <div className="absolute top-3 right-3 opacity-35 group-hover:opacity-75 transition-opacity">
                      {stat.icon}
                    </div>
                    <span className="text-3xl sm:text-4xl font-black block tracking-tight">
                      {stat.number}
                    </span>
                    <span className="text-[11px] uppercase font-bold text-purple-200 tracking-wider mt-1.5 block">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Key Highlights Card */}
              <div className="p-7 rounded-3xl bg-[#F8F7FA] border border-purple-100 shadow-sm">
                <h3 className="text-lg font-black text-[#2B005E] mb-4">
                  Key Highlights
                </h3>
                <ul className="space-y-3">
                  {keyHighlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-1" />
                      <span className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Logo - What does it reveal about us? */}
      <section className="relative w-full py-[60px] bg-[#F8F7FA] text-slate-900 overflow-hidden border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm">
            {/* Logo Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl bg-gradient-to-br from-indigo-50 via-purple-50 to-sky-50 border border-purple-100">
              <Image
                src="/images/Logo-with-blue-ring-1024x1024.png"
                alt="Shankara Online Solutions Logo"
                width={320}
                height={320}
                className="w-full max-w-[260px] h-auto object-contain drop-shadow-md"
              />
              <div className="flex items-center gap-4 mt-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-900">
                  <span className="w-3 h-3 rounded-full bg-indigo-700 inline-block" />
                  Indigo — Intuition &amp; Integrity
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-700">
                  <span className="w-3 h-3 rounded-full bg-sky-500 inline-block" />
                  Electric Blue — Passion &amp; Drive
                </span>
              </div>
            </div>

            {/* Logo Story */}
            <div className="lg:col-span-7 space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-100 text-[#6B21A8] text-xs font-black uppercase tracking-widest">
                Brand Story
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#2B005E] tracking-tight">
                Our Logo &ndash; What does it reveal about us?
              </h2>
              <p>
                Shankara Online Solutions embodies a harmonious blend of
                intuitive insight and unwavering dedication. Our logo reflects
                this ethos through its unique design and colour palette.
              </p>
              <p>
                The two &lsquo;S&rsquo;s in our logo are crafted in a vibrant
                fusion of Indigo and Electric Blue hues. Indigo, symbolizing
                intuition and profound perception, rests atop, representing our
                commitment to integrity, sincerity, and deep knowledge.
              </p>
              <p>
                At the base, the shade of Electric Blue ignites our passion and
                drive. It symbolizes our fervent dedication to delivering
                excellence, fueled by clarity of purpose and unwavering energy.
                This vibrant hue not only signifies our enthusiasm but also
                underscores our steadfast reliability and trustworthiness.
              </p>
              <p>
                Together, our logo tells the story of Shankara Online Solutions
                &ndash; a company driven by intuitive wisdom and fueled by a
                fervent passion for delivering exceptional results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Values */}
      <section className="relative w-full py-[60px] bg-white text-slate-900 overflow-hidden border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#6B21A8] text-xs font-black uppercase tracking-widest mb-4 shadow-sm border border-purple-200/60">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              What Drives Us
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2B005E] tracking-tight">
              Our Values
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Our values not only shape our identity and approach to work but
              also play a crucial role in driving the success of our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((val) => (
              <div
                key={val.title}
                className="p-7 rounded-3xl bg-[#F8F7FA] border border-purple-100 hover:border-purple-300 hover:bg-white shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${val.bg} border border-white shadow-sm flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  {val.icon}
                </div>
                <h3 className="text-lg font-black text-[#2B005E] mb-2">
                  {val.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export const AboutServicesSection: React.FC = () => {
  return (
    <section className="relative w-full py-[60px] bg-[#F8F7FA] text-slate-900 overflow-hidden border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 text-[#6B21A8] text-xs font-black uppercase tracking-widest mb-4 shadow-sm border border-purple-200/60">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#2B005E] tracking-tight">
            Creating Infinite Possibilities to Grow Online
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {allFiveServices.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1"
            >
              <div>
                <div
                  className={`p-5 bg-gradient-to-r ${service.gradient} text-white`}
                >
                  <div className="w-11 h-11 rounded-xl bg-white/20 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-base font-black leading-snug">
                    {service.title}
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
              <div className="px-5 pb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#2B005E] group-hover:text-purple-700">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
