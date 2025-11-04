import React from "react"

interface SectionTitleProps {
  title: string
  subtitle?: string
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="text-center my-10">
      <h2 className="text-3xl md:text-4xl font-bold text-blue-600">{title}</h2>
      {subtitle && <p className="text-gray-600 mt-2">{subtitle}</p>}
      <div className="w-20 h-1 bg-blue-600 mx-auto mt-3 rounded-full"></div>
    </div>
  )
}
