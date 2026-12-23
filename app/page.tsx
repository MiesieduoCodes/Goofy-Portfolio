import { Footer } from '@/components/layout/Footer'
import { AppsStage } from '@/components/home/AppsStage'
import { WhatIDo } from '@/components/sections/WhatIDo'
import { FeaturedWork } from '@/components/sections/FeaturedWork'
import { CallToAction } from '@/components/sections/CallToAction'
import { HomeIntro } from '@/components/home-intro'

export default function Home() {
  return (
    <div className="min-h-screen">
      <HomeIntro />
      <AppsStage />
      <WhatIDo />
      <FeaturedWork />
      <CallToAction />
      <Footer />
    </div>
  )
}
