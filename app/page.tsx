import { HomeClient } from "./HomeClient"
import { projects } from "@/content/site"

export default function Home() {
  return <HomeClient projects={projects} />
}
