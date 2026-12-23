import { readFileSync, readdirSync } from "fs"
import { join } from "path"
import { beforeEach, describe, expect, it } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { LangProvider, LangSwitch, translate, useLang } from "./i18n"
import { descriptionFor, toProject } from "./project-utils"
import { ru } from "./ru"

const sources = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory()
      ? e.name === "admin" ? [] : sources(join(dir, e.name))
      : /(?<!\.test)\.tsx$/.test(e.name) ? [join(dir, e.name)] : []
  )

function Probe() {
  return <p>{useLang().t("Services")}</p>
}

const show = () => render(<LangProvider><LangSwitch /><Probe /></LangProvider>)

beforeEach(() => {
  localStorage.clear()
  window.history.replaceState({}, "", "/")
})

describe("translations", () => {
  it("has Russian for every literal passed to t()", () => {
    const keys = [...sources("app"), ...sources("src")].flatMap((f) =>
      Array.from(readFileSync(f, "utf8").matchAll(/\bt\(\s*("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')\s*\)/g)).map((m) => m[1].slice(1, -1).replace(/\\(['"])/g, "$1"))
    )
    expect(keys.length).toBeGreaterThan(50)
    expect(keys.filter((k) => !(k in ru))).toEqual([])
  })

  it("falls back to English when a translation is missing", () => {
    expect(translate("ru", "Not in the list")).toBe("Not in the list")
  })
})

describe("language switch", () => {
  it("starts in English, switches to Russian and remembers it", () => {
    show()
    expect(screen.getByText("Services")).toBeInTheDocument()
    fireEvent.click(screen.getByRole("button", { name: "Русский" }))
    expect(screen.getByText("Услуги")).toBeInTheDocument()
    expect(document.documentElement.lang).toBe("ru")
    expect(localStorage.getItem("lang")).toBe("ru")
  })

  it("opens in Russian from a ?lang=ru link", () => {
    window.history.replaceState({}, "", "/?lang=ru")
    show()
    expect(screen.getByText("Услуги")).toBeInTheDocument()
  })
})

describe("project descriptions", () => {
  it("uses the Russian description only in Russian, and English when it is empty", () => {
    const p = toProject("a", { title: "Buzz", description: "Chat", descriptionRu: "Мессенджер" }, "mobile")
    expect(descriptionFor(p, "ru")).toBe("Мессенджер")
    expect(descriptionFor(p, "en")).toBe("Chat")
    expect(descriptionFor({ ...p, descriptionRu: " " }, "ru")).toBe("Chat")
  })
})
