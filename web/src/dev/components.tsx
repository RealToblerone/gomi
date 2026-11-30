import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card, CardHeader, CardContent } from '../components/ui/Card'
import { Skeleton } from '../components/ui/Skeleton'
import { FocusRing } from '../components/ui/FocusRing'

export function ComponentSheet() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-12">
      <h1 className="text-2xl font-bold">Component Sheet</h1>
      
      <section>
        <h2 className="text-xl font-medium mb-4">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="primary" size="sm">Small</Button>
          <Button variant="primary" size="md">Medium</Button>
          <Button variant="primary" size="lg">Large</Button>
          <Button variant="primary" disabled>Disabled</Button>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-4">Inputs</h2>
        <div className="space-y-3 max-w-md">
          <Input label="Default" placeholder="Enter text" />
          <Input label="With Error" placeholder="Error state" error="Something went wrong" />
          <Input label="Disabled" placeholder="Disabled" disabled />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-4">Cards</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>Card Header</CardHeader>
            <CardContent>Card content goes here</CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-[var(--color-fg-muted)]">Empty card</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-4">Skeletons</h2>
        <div className="space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-32 w-full" />
        </div>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-4">Focus Ring</h2>
        <FocusRing className="inline-block p-4 bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-[var(--radius-lg)]">
          <Button>Focus me</Button>
        </FocusRing>
      </section>

      <section>
        <h2 className="text-xl font-medium mb-4">Theme Preview</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="p-4 border border-[var(--color-border)] rounded-[var(--radius-lg)]" data-theme="dark">
            <h3 className="font-medium mb-2">Dark (default)</h3>
            <Button variant="primary">Button</Button>
            <Input className="mt-2 w-full" placeholder="Input" />
          </div>
          <div className="p-4 border border-[var(--color-border)] rounded-[var(--radius-lg)]" data-theme="light">
            <h3 className="font-medium mb-2">Light</h3>
            <Button variant="primary">Button</Button>
            <Input className="mt-2 w-full" placeholder="Input" />
          </div>
        </div>
      </section>
    </div>
  )
}
