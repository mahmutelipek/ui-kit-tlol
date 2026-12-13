import { AlignCenter, AlignLeft, AlignRight, Bold, Italic, Underline } from 'lucide-react'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Item } from '@/lib/registry'

export const toggleItems: Item[] = [
  {
    id: 'toggle',
    title: 'Toggle',
    description: 'A two-state button that can be either on or off.',
    deps: 'radix-ui class-variance-authority',
    file: 'toggle',
    usage: `import { Toggle } from "@/components/ui/toggle"

<Toggle aria-label="Toggle bold"><Bold /></Toggle>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <>
            <Toggle aria-label="Toggle bold"><Bold /></Toggle>
            <Toggle aria-label="Toggle italic" defaultPressed><Italic /></Toggle>
            <Toggle aria-label="Toggle underline" disabled><Underline /></Toggle>
          </>
        ),
        code: `<Toggle aria-label="Toggle bold"><Bold /></Toggle>
<Toggle aria-label="Toggle italic" defaultPressed><Italic /></Toggle>
<Toggle aria-label="Toggle underline" disabled><Underline /></Toggle>`,
      },
      {
        title: 'Outline',
        preview: (
          <>
            <Toggle variant="outline" aria-label="Toggle bold"><Bold /></Toggle>
            <Toggle variant="outline" aria-label="Toggle italic" defaultPressed><Italic /></Toggle>
          </>
        ),
        code: `<Toggle variant="outline" aria-label="Toggle bold"><Bold /></Toggle>
<Toggle variant="outline" aria-label="Toggle italic" defaultPressed><Italic /></Toggle>`,
      },
      {
        title: 'With text',
        preview: (
          <>
            <Toggle aria-label="Toggle italic"><Italic /> Italic</Toggle>
            <Toggle variant="outline" aria-label="Toggle bold" defaultPressed><Bold /> Bold</Toggle>
          </>
        ),
        code: `<Toggle aria-label="Toggle italic"><Italic /> Italic</Toggle>
<Toggle variant="outline" defaultPressed><Bold /> Bold</Toggle>`,
      },
      {
        title: 'Sizes',
        preview: (
          <>
            <Toggle size="sm" variant="outline" aria-label="Small"><Bold /></Toggle>
            <Toggle variant="outline" aria-label="Default"><Bold /></Toggle>
            <Toggle size="lg" variant="outline" aria-label="Large"><Bold /></Toggle>
          </>
        ),
        code: `<Toggle size="sm" variant="outline"><Bold /></Toggle>
<Toggle variant="outline"><Bold /></Toggle>
<Toggle size="lg" variant="outline"><Bold /></Toggle>`,
      },
    ],
  },
  {
    id: 'toggle-group',
    title: 'Toggle Group',
    description: 'A set of two-state buttons that can be toggled on or off.',
    deps: 'radix-ui class-variance-authority',
    file: 'toggle toggle-group',
    usage: `import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

<ToggleGroup type="single" defaultValue="left">
  <ToggleGroupItem value="left" aria-label="Align left"><AlignLeft /></ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align center"><AlignCenter /></ToggleGroupItem>
</ToggleGroup>`,
    examples: [
      {
        title: 'Single',
        preview: (
          <ToggleGroup type="single" defaultValue="left" variant="outline">
            <ToggleGroupItem value="left" aria-label="Align left"><AlignLeft /></ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="Align center"><AlignCenter /></ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="Align right"><AlignRight /></ToggleGroupItem>
          </ToggleGroup>
        ),
        code: `<ToggleGroup type="single" defaultValue="left" variant="outline">
  <ToggleGroupItem value="left" aria-label="Align left"><AlignLeft /></ToggleGroupItem>
  <ToggleGroupItem value="center" aria-label="Align center"><AlignCenter /></ToggleGroupItem>
  <ToggleGroupItem value="right" aria-label="Align right"><AlignRight /></ToggleGroupItem>
</ToggleGroup>`,
      },
      {
        title: 'Multiple',
        preview: (
          <ToggleGroup type="multiple" defaultValue={['bold', 'italic']} variant="outline">
            <ToggleGroupItem value="bold" aria-label="Bold"><Bold /></ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="Italic"><Italic /></ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="Underline"><Underline /></ToggleGroupItem>
          </ToggleGroup>
        ),
        code: `<ToggleGroup type="multiple" defaultValue={["bold", "italic"]} variant="outline">
  <ToggleGroupItem value="bold"><Bold /></ToggleGroupItem>
  <ToggleGroupItem value="italic"><Italic /></ToggleGroupItem>
  <ToggleGroupItem value="underline"><Underline /></ToggleGroupItem>
</ToggleGroup>`,
      },
      {
        title: 'Default style',
        preview: (
          <ToggleGroup type="single" defaultValue="month">
            <ToggleGroupItem value="day">Day</ToggleGroupItem>
            <ToggleGroupItem value="week">Week</ToggleGroupItem>
            <ToggleGroupItem value="month">Month</ToggleGroupItem>
          </ToggleGroup>
        ),
        code: `<ToggleGroup type="single" defaultValue="month">
  <ToggleGroupItem value="day">Day</ToggleGroupItem>
  <ToggleGroupItem value="week">Week</ToggleGroupItem>
  <ToggleGroupItem value="month">Month</ToggleGroupItem>
</ToggleGroup>`,
      },
      {
        title: 'Spacing',
        preview: (
          <ToggleGroup type="multiple" variant="outline" spacing={2} defaultValue={['wifi']}>
            <ToggleGroupItem value="wifi">Wi-Fi</ToggleGroupItem>
            <ToggleGroupItem value="bluetooth">Bluetooth</ToggleGroupItem>
            <ToggleGroupItem value="airplane">Airplane</ToggleGroupItem>
          </ToggleGroup>
        ),
        code: `<ToggleGroup type="multiple" variant="outline" spacing={2}>
  <ToggleGroupItem value="wifi">Wi-Fi</ToggleGroupItem>
  <ToggleGroupItem value="bluetooth">Bluetooth</ToggleGroupItem>
  <ToggleGroupItem value="airplane">Airplane</ToggleGroupItem>
</ToggleGroup>`,
      },
    ],
  },
]
