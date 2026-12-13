import { Card } from '@/components/ui/card'

export const title = 'Image overlay'

export default function ImageOverlayCard() {
  return (
    <Card className="relative aspect-[344/409] w-[344px] max-w-full overflow-hidden border-0 p-0">
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-(--surface-overlay) to-transparent p-(--card-padding) pt-16 text-(--text-inverse)">
        <p className="text-sm opacity-80">New attraction</p>
        <h3 className="text-xl font-semibold">Cosmic coaster</h3>
      </div>
    </Card>
  )
}
