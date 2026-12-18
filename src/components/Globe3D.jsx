'use client'

import React, { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'
import Globe from 'globe.gl'

const EARTH_DAY_TEXTURE = 'https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg'
const EARTH_NIGHT_TEXTURE = 'https://unpkg.com/three-globe/example/img/earth-night.jpg'

export default function Globe3D({ className = '', markers = [], config = {}, onMarkerClick, onMarkerHover }) {
  const containerRef = useRef(null)
  const globeRef = useRef(null)
  const { resolvedTheme } = useTheme()
  const themeRef = useRef(resolvedTheme)
  themeRef.current = resolvedTheme

  useEffect(() => {
    if (!containerRef.current) return
    const container = containerRef.current

    const width = config.width ?? 320
    const height = config.height ?? 320

    const globe = Globe()(container)
      // globe.gl otherwise defaults to the full browser viewport.
      .width(width)
      .height(height)
      .globeImageUrl(
        config.globeImageUrl ||
          (themeRef.current === 'light' ? EARTH_DAY_TEXTURE : EARTH_NIGHT_TEXTURE),
      )
      .backgroundColor('rgba(0,0,0,0)')
      .showAtmosphere(true)
      .atmosphereColor(
        themeRef.current === 'light'
          ? config.lightAtmosphereColor || 'rgba(96,165,250,0.45)'
          : config.atmosphereColor || 'rgba(99,102,241,0.6)',
      )

    globeRef.current = globe

    // controls / auto-rotate
    try {
      globe.controls().autoRotate = true
      globe.controls().autoRotateSpeed = config.autoRotateSpeed ?? 0.4
      if (config.pointOfView) globe.pointOfView(config.pointOfView)
      else globe.pointOfView({ lat: 10, lng: 0, altitude: 2 })
    } catch (e) {
      // ignore
    }

    return () => {
      try {
        const renderer = globe.renderer()
        if (renderer && renderer.dispose) renderer.dispose()
      } catch (e) {}
      if (container) container.innerHTML = ''
    }
  }, [config])

  useEffect(() => {
    const globe = globeRef.current
    if (!globe) return

    const isLightTheme = resolvedTheme === 'light'
    globe.globeImageUrl(
      config.globeImageUrl || (isLightTheme ? EARTH_DAY_TEXTURE : EARTH_NIGHT_TEXTURE),
    )
    globe.atmosphereColor(
      isLightTheme
        ? config.lightAtmosphereColor || 'rgba(96,165,250,0.45)'
        : config.atmosphereColor || 'rgba(99,102,241,0.6)',
    )
  }, [config, resolvedTheme])

  // markers (html elements) — update when markers change
  useEffect(() => {
    const globe = globeRef.current
    if (!globe) return
    const isLightTheme = resolvedTheme === 'light'

    if (!markers || markers.length === 0) {
      globe.htmlElementsData([])
      return
    }

    globe.htmlElementsData(markers).htmlElement((d) => {
      const el = document.createElement('div')
      el.className = 'globe-marker'
      el.style.pointerEvents = 'auto'
      el.style.display = 'flex'
      el.style.flexDirection = 'column'
      el.style.alignItems = 'center'
      el.style.width = '64px'
      el.style.transform = 'translate(-50%, -50%)'

      const img = document.createElement('img')
      img.src = d.src
      img.alt = d.label || ''
      img.style.width = '48px'
      img.style.height = '48px'
      img.style.borderRadius = '9999px'
      img.style.border = isLightTheme
        ? '2px solid rgba(99,102,241,0.25)'
        : '2px solid rgba(99,102,241,0.18)'
      img.style.boxShadow = isLightTheme
        ? '0 6px 18px rgba(15,23,42,0.22)'
        : '0 6px 18px rgba(0,0,0,0.6)'

      const lbl = document.createElement('div')
      lbl.textContent = d.label || ''
      lbl.style.boxSizing = 'border-box'
      lbl.style.width = '104px'
      lbl.style.marginTop = '7px'
      lbl.style.padding = '5px 7px'
      lbl.style.borderRadius = '8px'
      lbl.style.border = isLightTheme
        ? '1px solid rgba(148,163,184,0.35)'
        : '1px solid rgba(255,255,255,0.16)'
      lbl.style.background = isLightTheme
        ? 'rgba(255,255,255,0.96)'
        : 'rgba(15,23,42,0.94)'
      lbl.style.backdropFilter = 'blur(8px)'
      lbl.style.boxShadow = isLightTheme
        ? '0 4px 14px rgba(15,23,42,0.12)'
        : '0 4px 14px rgba(0,0,0,0.35)'
      lbl.style.fontSize = '10px'
      lbl.style.fontWeight = '500'
      lbl.style.lineHeight = '1.3'
      lbl.style.color = isLightTheme ? 'rgba(15,23,42,0.92)' : 'rgba(235,235,235,0.95)'
      lbl.style.textAlign = 'center'

      el.appendChild(img)
      el.appendChild(lbl)

      el.addEventListener('click', () => onMarkerClick && onMarkerClick(d))
      el.addEventListener('mouseenter', () => onMarkerHover && onMarkerHover(d))
      el.addEventListener('mouseleave', () => onMarkerHover && onMarkerHover(null))

      return el
    })
  }, [markers, onMarkerClick, onMarkerHover, resolvedTheme])

  return (
    <div className={className}>
      <div ref={containerRef} style={{ width: config.width ?? 320, height: config.height ?? 320 }} />
    </div>
  )
}
