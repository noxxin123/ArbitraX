"use client"

import { useEffect, useRef } from "react"

const VALS = [0.08, 0.14, 0.11, 0.19, 0.26, 0.18, 0.29, 0.22]
const LABELS = ["09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30"]

export function SignalChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const cssW = canvas.clientWidth || 720
    const cssH = canvas.clientHeight || 220
    canvas.width = cssW * dpr
    canvas.height = cssH * dpr
    ctx.scale(dpr, dpr)

    const w = cssW
    const h = cssH
    const vals = VALS
    const pad = { l: 38, r: 16, t: 18, b: 26 }
    const min = 0.05
    const max = 0.32
    const x = (i: number) => pad.l + (i * (w - pad.l - pad.r)) / (vals.length - 1)
    const y = (v: number) => h - pad.b - ((v - min) / (max - min)) * (h - pad.t - pad.b)

    ctx.clearRect(0, 0, w, h)

    // gridlines
    ctx.strokeStyle = "rgba(255,255,255,.06)"
    ctx.lineWidth = 1
    ctx.font = "11px Inter, sans-serif"
    ctx.fillStyle = "#7f7469"
    for (let i = 0; i <= 3; i++) {
      const gy = pad.t + (i * (h - pad.t - pad.b)) / 3
      ctx.beginPath()
      ctx.moveTo(pad.l, gy)
      ctx.lineTo(w - pad.r, gy)
      ctx.stroke()
      const val = max - (i * (max - min)) / 3
      ctx.fillText(`${(val * 100).toFixed(2)}%`, 2, gy + 3)
    }

    // x labels
    ctx.textAlign = "center"
    LABELS.forEach((lbl, i) => {
      if (i % 2 === 0) ctx.fillText(lbl, x(i), h - 6)
    })
    ctx.textAlign = "start"

    // area fill
    const grad = ctx.createLinearGradient(0, pad.t, 0, h - pad.b)
    grad.addColorStop(0, "rgba(216,177,111,.35)")
    grad.addColorStop(0.5, "rgba(216,177,111,.12)")
    grad.addColorStop(1, "rgba(216,177,111,0)")

    ctx.beginPath()
    ctx.moveTo(x(0), h - pad.b)
    vals.forEach((v, i) => ctx.lineTo(x(i), y(v)))
    ctx.lineTo(x(vals.length - 1), h - pad.b)
    ctx.closePath()
    ctx.fillStyle = grad
    ctx.fill()

    // smooth line
    ctx.beginPath()
    vals.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))))
    ctx.strokeStyle = "#d8b16f"
    ctx.lineWidth = 3
    ctx.lineJoin = "round"
    ctx.stroke()

    // endpoint marker
    const lx = x(vals.length - 1)
    const ly = y(vals[vals.length - 1])
    ctx.beginPath()
    ctx.arc(lx, ly, 10, 0, Math.PI * 2)
    ctx.fillStyle = "rgba(216,177,111,.18)"
    ctx.fill()
    ctx.beginPath()
    ctx.arc(lx, ly, 4.5, 0, Math.PI * 2)
    ctx.fillStyle = "#f1d39e"
    ctx.fill()
  }, [])

  return <canvas ref={canvasRef} aria-label="Opportunity pulse chart — net spread over time" />
}
