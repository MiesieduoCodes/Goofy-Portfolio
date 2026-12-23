"use client"

import { DisciplinePage } from "@/components/discipline-page"
import { websiteCategory } from "@/components/projects"

export default function MobilePage() {
  return (
    <DisciplinePage
      label="Mobile development"
      titleLines={["Mobile", "Apps"]}
      intro="Android and cross-platform apps that are fast, clear and easy to use."
      collectionName="websites"
      categorize={websiteCategory}
      category="mobile"
      toolsCategory="mobile"
      capabilities={[
        { title: "Android", text: "Native Android apps built with Kotlin." },
        { title: "Cross-Platform", text: "One app for Android and iPhone, built with React Native and Expo." },
        { title: "Desktop", text: "Windows versions of the same app, so phone and computer stay together." },
        { title: "Progressive Web Apps", text: "Web apps that feel native on mobile, with offline capabilities." },
      ]}
      process={[
        { title: "Discovery & Strategy", text: "User needs, market research and defining the app's requirements and features." },
        { title: "UI/UX Design", text: "Intuitive interfaces, user flows and pixel-perfect designs for mobile screens." },
        { title: "Development", text: "Robust, scalable apps with clean code and a focus on performance." },
        { title: "Launch & Support", text: "App store deployment and ongoing maintenance and updates." },
      ]}
      empty={{ title: "Apps coming soon", text: "Mobile projects will appear here as they ship." }}
      cta={{ eyebrow: "Got an app idea?", title: "Let's build it" }}
    />
  )
}
