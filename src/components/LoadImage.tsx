"use client"

import Image, { type ImageProps } from "next/image"
import { useState } from "react"

/** next/image with a shimmering skeleton until the picture has actually arrived. */
export function LoadImage({ className = "", wrapperClassName = "", ...props }: ImageProps & { wrapperClassName?: string }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && <div className="skeleton absolute inset-0" aria-hidden />}
      <Image
        {...props}
        alt={props.alt}
        onLoad={() => setLoaded(true)}
        className={`${className} transition-[opacity,filter,transform] duration-700 ${loaded ? "opacity-100 blur-0" : "opacity-0 blur-md"}`}
      />
    </div>
  )
}
