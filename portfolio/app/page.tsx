"use client";

import { MotionDiv } from "./components/MotionDiv";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import DownloadCvButton from "./components/DownloadCvButton";
import { experience } from "./data/experience";
import { skillTags } from "./data/skills";
import { principles } from "./data/principles";

// Dynamic import with SSR disabled to prevent hydration mismatch
const HeroContent = dynamic(() => import("./components/HeroContent"), {
  ssr: false,
  loading: () => (
    <div className="text-center space-y-6 md:space-y-8">
      <div className="relative w-28 h-28 md:w-32 md:h-32 mx-auto mb-6 md:mb-8">
        <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-700 border-4 border-white dark:border-gray-800 shadow-lg" />
      </div>
      <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
        Giannis Katsanakis
      </h1>
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mt-3 md:mt-4">
        AI Data Platform Engineer & Technical Lead
      </h2>
      <p className="text-lg sm:text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
        Building governed generative AI and data platforms on AWS
      </p>
      <div className="flex flex-wrap justify-center gap-4">
        <Link
          href="/contact"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-colors"
        >
          Contact Me
        </Link>
        <DownloadCvButton />
      </div>
    </div>
  ),
});

export default function Home() {

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] md:h-[60vh] flex items-center justify-center overflow-hidden py-20 md:py-0">
        <div className="absolute inset-0">
          <Image
            src="/images/hero/london-docklands-hero.jpg"
            alt="London Docklands Cityscape"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-50/80 to-white/80 dark:from-gray-900/90 dark:to-gray-800/90 z-0" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <HeroContent />
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <MotionDiv
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center space-y-6 opacity-0 translate-y-[20px]"
          >
            <h2 className="text-3xl sm:text-4xl font-bold">
              About Me
            </h2>
            <p className="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
              AI Data Platform Engineer and Technical Lead with 5+ years of software engineering experience. I lead the
              technical delivery of Bank of Ireland&apos;s enterprise generative AI platform on AWS, where every model call
              passes through a governed Amazon Bedrock gateway that applies guardrails, PII masking, audit and cost
              attribution. I also design the data side, from document ingestion and retrieval to run-time access control.
              My foundation is Java, Spring Boot and microservices, and I take designs through security review and
              architecture boards in regulated environments.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline"
            >
              Learn more about my journey
              <svg
                className="ml-2 w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </MotionDiv>
        </div>
      </section>

      {/* Principles Section */}
      <section className="pb-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <MotionDiv
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="opacity-0"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                How I Build AI Platforms
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                The principles behind the enterprise AI platform I lead.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {principles.map((principle, index) => (
                <MotionDiv
                  key={principle.title}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 text-center space-y-4 opacity-0 translate-y-[20px]"
                >
                  <div className="w-12 h-12 mx-auto bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                    {principle.icon}
                  </div>
                  <h3 className="text-lg font-semibold">{principle.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{principle.description}</p>
                </MotionDiv>
              ))}
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <MotionDiv
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="opacity-0"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
              Technical Skills
            </h2>
            <div className="space-y-6">
              {Object.entries(skillTags).map(([category, categorySkills], categoryIndex) => (
                <MotionDiv
                  key={category}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-900 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center gap-3 opacity-0 translate-y-[20px]"
                >
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 sm:w-40 shrink-0">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </MotionDiv>
              ))}
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <MotionDiv
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="space-y-12 opacity-0"
          >
            <div className="text-center">
              <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                Professional Experience
              </h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                From backend engineering to leading enterprise AI platforms.
              </p>
            </div>
            <div className="space-y-8">
              {experience.map((job, index) => (
                <MotionDiv
                  key={`${job.company}-${job.period}`}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 opacity-0 translate-y-[20px]"
                >
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold">{job.role}</h3>
                    <p className="text-blue-600 dark:text-blue-400">{job.company}</p>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-gray-600 dark:text-gray-300 text-sm gap-1">
                      <span>{job.period}</span>
                      <span>{job.location}</span>
                    </div>
                  </div>
                </MotionDiv>
              ))}
            </div>
          </MotionDiv>
        </div>
      </section>
    </div>
  );
}
