import { useState, useRef } from 'react'
import { Card, CardContent } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function Movies() {
  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Movies</h1>
      <Card>
        <CardContent className="p-8 text-center text-[var(--color-fg-muted)]">
          Movies coming soon
        </CardContent>
      </Card>
    </div>
  )
}
