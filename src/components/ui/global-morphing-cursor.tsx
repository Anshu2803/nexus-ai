"use client"

import { useEffect, useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

interface CursorProps {}

export function GlobalMorphingCursor({}: CursorProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)
  const [blendMode, setBlendMode] = useState<'multiply' | 'normal'>('normal')

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY })
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleElementEnter = useCallback(() => {
    setIsHovered(true)
    setBlendMode('multiply')
  }, [])

  const handleElementLeave = useCallback(() => {
    setIsHovered(false)
    setBlendMode('normal')
  }, [])

  useEffect(() => {
    const handlePointerEnter = (e: PointerEvent) => {
      handleElementEnter()
    }
    const handlePointerLeave = (e: PointerEvent) => {
      handleElementLeave()
    }

    document.addEventListener('pointerenter', handlePointerEnter, { capture: true })
    document.addEventListener('pointerleave', handlePointerLeave, { capture: true })

    return () => {
      document.removeEventListener('pointerenter', handlePointerEnter, { capture: true })
      document.removeEventListener('pointerleave', handlePointerLeave, { capture: true })
    }
  }, [])

  return (
    <div 
      className={cn(
        'fixed top-0 left-0 w-4 h-4 rounded-full bg-gradient-to-r from-accent-primary to-highlight-indigo z-[9999] pointer-events-none transition-all duration-300 mix-blend-screen',
        isHovered && 'w-16 h-16 opacity-80 shadow-2xl shadow-accent-glow blur-sm'
      )}
      style={{
        left: mousePos.x - 8,
        top: mousePos.y - 8,
        mixBlendMode: blendMode,
        transform: `translateZ(0) scale(${isHovered ? 1.5 : 1})`
      }}
    />
  )
}
