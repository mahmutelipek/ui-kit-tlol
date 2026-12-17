import type { ReactNode } from 'react'
import { useState } from 'react'
import { ArrowRight, CircleAlert, CircleCheck, Info, Loader2, Mail, Plus, Terminal, TriangleAlert } from 'lucide-react'
import { AlertStateTable, AlertStatesDemo } from '@/components/alert-states'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Alert, AlertAction, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Skeleton } from '@/components/ui/skeleton'
import { Switch } from '@/components/ui/switch'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { extra } from '@/lib/registry-extra'
import { dialogExamples } from '@/lib/dialog-examples'
import { toggleItems } from '@/lib/registry-toggle'
import { moreItems } from '@/lib/registry-more'
import { newItems } from '@/lib/registry-new'
import { projectItems } from '@/lib/registry-project'
import { BLOCK_IDS, blockItems } from '@/lib/registry-blocks'
import { cardItems } from '@/lib/registry-cards'
import { PAGE_IDS, pageItems } from '@/lib/registry-pages'
import { EXTRA_IDS, extraItems } from '@/lib/registry-extras'
import { MOBILE_IDS, mobileItems } from '@/lib/registry-mobile'
import { stateExamples } from '@/lib/registry-states'
import { componentProps, type Prop } from '@/lib/registry-props'

export type Example = { title: string; preview: ReactNode; code: string; align?: 'center' | 'start'; group?: string }
export type Platform = 'Web' | 'App'
export type Item = {
  props?: Prop[]
  platforms?: Platform[]
  id: string
  title: string
  description: string
  deps: string
  file: string
  usage: string
  examples: Example[]
  /** A page block: shown in a framed preview of this height, with its own source loaded when needed. */
  page?: { height: number; Demo: () => ReactNode; source: () => Promise<string> }
}

const items: Item[] = [
  {
    id: 'button',
    title: 'Button',
    description: 'Displays a button or a component that looks like a button.',
    deps: 'radix-ui class-variance-authority',
    file: 'button',
    usage: `import { Button } from "@/components/ui/button"

<Button variant="outline">Button</Button>`,
    examples: [
      {
        title: 'Variants',
        preview: (
          <>
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </>
        ),
        code: `<Button>Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>`,
      },
      {
        title: 'Sizes',
        preview: (
          <>
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" variant="outline" aria-label="Add"><Plus /></Button>
          </>
        ),
        code: `<Button size="sm">Small</Button>
<Button>Default</Button>
<Button size="lg">Large</Button>
<Button size="icon" variant="outline"><Plus /></Button>`,
      },
      {
        title: 'With icon',
        preview: (
          <>
            <Button><Mail /> Login with email</Button>
            <Button variant="secondary">Next <ArrowRight /></Button>
          </>
        ),
        code: `<Button><Mail /> Login with email</Button>
<Button variant="secondary">Next <ArrowRight /></Button>`,
      },
      {
        title: 'Loading',
        preview: <Button disabled><Loader2 className="animate-spin" /> Please wait</Button>,
        code: `<Button disabled>
  <Loader2 className="animate-spin" /> Please wait
</Button>`,
      },
    ],
  },
  {
    id: 'badge',
    title: 'Badge',
    description: 'Displays a badge or a component that looks like a badge.',
    deps: 'radix-ui class-variance-authority',
    file: 'badge',
    usage: `import { Badge } from "@/components/ui/badge"

<Badge variant="secondary">Badge</Badge>`,
    examples: [
      {
        title: 'Colors',
        preview: (
          <>
            <Badge color="theme" appearance="solid">Theme</Badge>
            <Badge color="green">Green</Badge>
            <Badge color="amber">Amber</Badge>
            <Badge color="red" appearance="outline">Red</Badge>
            <Badge color="blue" dot>Blue</Badge>
          </>
        ),
        code: `<Badge color="theme" appearance="solid">Theme</Badge>
<Badge color="green">Green</Badge>
<Badge color="amber">Amber</Badge>
<Badge color="red" appearance="outline">Red</Badge>
<Badge color="blue" dot>Blue</Badge>

// 13 colors, 3 looks, see Custom Components / Badges`,
      },
      {
        title: 'Variants',
        preview: (
          <>
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </>
        ),
        code: `<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="destructive">Destructive</Badge>
<Badge variant="outline">Outline</Badge>`,
      },
    ],
  },
  {
    id: 'card',
    title: 'Card',
    description: 'Displays a card with header, content, and footer.',
    deps: '',
    file: 'card',
    usage: `import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card Description</CardDescription>
  </CardHeader>
  <CardContent>Card Content</CardContent>
  <CardFooter>Card Footer</CardFooter>
</Card>`,
    examples: [
      {
        title: 'Login form',
        preview: (
          <Card className="w-full max-w-sm">
            <CardHeader>
              <CardTitle>Login to your account</CardTitle>
              <CardDescription>Enter your email below to login to your account.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="card-email">Email</FieldLabel>
                  <Input id="card-email" type="email" placeholder="m@example.com" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="card-password">Password</FieldLabel>
                  <Input id="card-password" type="password" />
                </Field>
              </FieldGroup>
            </CardContent>
            <CardFooter className="flex-col gap-2">
              <Button className="w-full">Login</Button>
              <Button variant="outline" className="w-full">Login with Google</Button>
            </CardFooter>
          </Card>
        ),
        code: `<Card className="w-full max-w-sm">
  <CardHeader>
    <CardTitle>Login to your account</CardTitle>
    <CardDescription>
      Enter your email below to login to your account.
    </CardDescription>
  </CardHeader>
  <CardContent>
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" type="email" placeholder="m@example.com" />
      </Field>
      <Field>
        <FieldLabel htmlFor="password">Password</FieldLabel>
        <Input id="password" type="password" />
      </Field>
    </FieldGroup>
  </CardContent>
  <CardFooter className="flex-col gap-2">
    <Button className="w-full">Login</Button>
    <Button variant="outline" className="w-full">Login with Google</Button>
  </CardFooter>
</Card>`,
      },
    ],
  },
  {
    id: 'input',
    title: 'Input',
    description: 'Displays a form input field or a component that looks like an input field.',
    deps: '',
    file: 'input',
    usage: `import { Input } from "@/components/ui/input"

<Input />`,
    examples: [
      { title: 'Default', preview: <Input className="max-w-sm" type="email" placeholder="Email" />, code: `<Input type="email" placeholder="Email" />` },
      {
        title: 'With label',
        preview: (
          <Field className="max-w-sm">
            <FieldLabel htmlFor="email-2">Email</FieldLabel>
            <Input id="email-2" type="email" placeholder="m@example.com" />
            <FieldDescription>We will never share your email.</FieldDescription>
          </Field>
        ),
        code: `<Field>
  <FieldLabel htmlFor="email">Email</FieldLabel>
  <Input id="email" type="email" placeholder="m@example.com" />
  <FieldDescription>We will never share your email.</FieldDescription>
</Field>`,
      },
      {
        title: 'With button',
        preview: (
          <div className="flex w-full max-w-sm items-center gap-2">
            <Input type="email" placeholder="Email" />
            <Button variant="outline">Subscribe</Button>
          </div>
        ),
        code: `<div className="flex w-full max-w-sm items-center gap-2">
  <Input type="email" placeholder="Email" />
  <Button variant="outline">Subscribe</Button>
</div>`,
      },
      { title: 'Disabled', preview: <Input className="max-w-sm" disabled placeholder="Disabled" />, code: `<Input disabled placeholder="Disabled" />` },
    ],
  },
  {
    id: 'textarea',
    title: 'Textarea',
    description: 'Displays a form textarea or a component that looks like a textarea.',
    deps: '',
    file: 'textarea',
    usage: `import { Textarea } from "@/components/ui/textarea"

<Textarea />`,
    examples: [
      { title: 'Default', preview: <Textarea className="max-w-sm" placeholder="Type your message here." />, code: `<Textarea placeholder="Type your message here." />` },
      {
        title: 'With button',
        preview: (
          <div className="grid w-full max-w-sm gap-2">
            <Textarea placeholder="Type your message here." />
            <Button>Send message</Button>
          </div>
        ),
        code: `<div className="grid w-full gap-2">
  <Textarea placeholder="Type your message here." />
  <Button>Send message</Button>
</div>`,
      },
    ],
  },
  {
    id: 'checkbox',
    title: 'Checkbox',
    description: 'A control that allows the user to toggle between checked and not checked.',
    deps: 'radix-ui lucide-react',
    file: 'checkbox',
    usage: `import { Checkbox } from "@/components/ui/checkbox"

<Checkbox />`,
    examples: [
      {
        title: 'With text',
        preview: (
          <div className="flex items-center gap-3">
            <Checkbox id="terms" />
            <Label htmlFor="terms">Accept terms and conditions</Label>
          </div>
        ),
        code: `<div className="flex items-center gap-3">
  <Checkbox id="terms" />
  <Label htmlFor="terms">Accept terms and conditions</Label>
</div>`,
      },
      {
        title: 'Disabled',
        preview: (
          <div className="flex items-center gap-3">
            <Checkbox id="terms-2" disabled />
            <Label htmlFor="terms-2">Accept terms and conditions</Label>
          </div>
        ),
        code: `<Checkbox id="terms" disabled />`,
      },
    ],
  },
  {
    id: 'radio-group',
    title: 'Radio Group',
    description: 'A set of checkable buttons where no more than one can be checked at a time.',
    deps: 'radix-ui lucide-react',
    file: 'radio-group',
    usage: `import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

<RadioGroup defaultValue="option-one">
  <div className="flex items-center gap-3">
    <RadioGroupItem value="option-one" id="option-one" />
    <Label htmlFor="option-one">Option One</Label>
  </div>
</RadioGroup>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <RadioGroup defaultValue="comfortable">
            {['default', 'comfortable', 'compact'].map((v) => (
              <div key={v} className="flex items-center gap-3">
                <RadioGroupItem value={v} id={`r-${v}`} />
                <Label htmlFor={`r-${v}`} className="capitalize">{v}</Label>
              </div>
            ))}
          </RadioGroup>
        ),
        code: `<RadioGroup defaultValue="comfortable">
  <div className="flex items-center gap-3">
    <RadioGroupItem value="default" id="r1" />
    <Label htmlFor="r1">Default</Label>
  </div>
  <div className="flex items-center gap-3">
    <RadioGroupItem value="comfortable" id="r2" />
    <Label htmlFor="r2">Comfortable</Label>
  </div>
  <div className="flex items-center gap-3">
    <RadioGroupItem value="compact" id="r3" />
    <Label htmlFor="r3">Compact</Label>
  </div>
</RadioGroup>`,
      },
    ],
  },
  {
    id: 'switch',
    title: 'Switch',
    description: 'A control that allows the user to toggle between checked and not checked.',
    deps: 'radix-ui',
    file: 'switch',
    usage: `import { Switch } from "@/components/ui/switch"

<Switch />`,
    examples: [
      {
        title: 'Default',
        preview: (
          <div className="flex items-center gap-2">
            <Switch id="airplane-mode" />
            <Label htmlFor="airplane-mode">Airplane Mode</Label>
          </div>
        ),
        code: `<div className="flex items-center gap-2">
  <Switch id="airplane-mode" />
  <Label htmlFor="airplane-mode">Airplane Mode</Label>
</div>`,
      },
    ],
  },
  {
    id: 'select',
    title: 'Select',
    description: 'Displays a list of options for the user to pick from, triggered by a button.',
    deps: 'radix-ui lucide-react',
    file: 'select',
    usage: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

<Select>
  <SelectTrigger className="w-[180px]">
    <SelectValue placeholder="Theme" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="light">Light</SelectItem>
    <SelectItem value="dark">Dark</SelectItem>
  </SelectContent>
</Select>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <Select>
            <SelectTrigger className="w-[220px]" aria-label="Park">
              <SelectValue placeholder="Select a park" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="land">The Land of Legends</SelectItem>
                <SelectItem value="kingdom">Kingdom Hotel</SelectItem>
                <SelectItem value="aqua">Aqua Park</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        ),
        code: `<Select>
  <SelectTrigger className="w-[220px]">
    <SelectValue placeholder="Select a park" />
  </SelectTrigger>
  <SelectContent>
    <SelectGroup>
      <SelectItem value="land">The Land of Legends</SelectItem>
      <SelectItem value="kingdom">Kingdom Hotel</SelectItem>
      <SelectItem value="aqua">Aqua Park</SelectItem>
    </SelectGroup>
  </SelectContent>
</Select>`,
      },
    ],
  },
  {
    id: 'tabs',
    title: 'Tabs',
    description: 'A set of layered sections of content, known as tab panels, that are displayed one at a time.',
    deps: 'radix-ui class-variance-authority',
    file: 'tabs',
    usage: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

<Tabs defaultValue="account">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <Tabs defaultValue="account" className="w-full max-w-md">
            <TabsList>
              <TabsTrigger value="account">Account</TabsTrigger>
              <TabsTrigger value="password">Password</TabsTrigger>
            </TabsList>
            <TabsContent value="account">
              <Card>
                <CardHeader>
                  <CardTitle>Account</CardTitle>
                  <CardDescription>Make changes to your account here.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Field>
                    <FieldLabel htmlFor="tab-name">Name</FieldLabel>
                    <Input id="tab-name" defaultValue="Land of Legends" />
                  </Field>
                </CardContent>
                <CardFooter><Button>Save changes</Button></CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="password">
              <Card>
                <CardHeader>
                  <CardTitle>Password</CardTitle>
                  <CardDescription>Change your password here.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Field>
                    <FieldLabel htmlFor="tab-current">Current password</FieldLabel>
                    <Input id="tab-current" type="password" />
                  </Field>
                </CardContent>
                <CardFooter><Button>Save password</Button></CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        ),
        code: `<Tabs defaultValue="account" className="w-full max-w-md">
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <Card>
      <CardHeader>
        <CardTitle>Account</CardTitle>
        <CardDescription>Make changes to your account here.</CardDescription>
      </CardHeader>
      <CardContent>
        <Field>
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input id="name" defaultValue="Land of Legends" />
        </Field>
      </CardContent>
      <CardFooter><Button>Save changes</Button></CardFooter>
    </Card>
  </TabsContent>
  <TabsContent value="password">...</TabsContent>
</Tabs>`,
      },
    ],
  },
  {
    id: 'alert',
    title: 'Alert',
    description: 'Displays a callout for user attention.',
    deps: 'class-variance-authority',
    file: 'alert',
    usage: `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

<Alert>
  <Terminal />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>You can add components to your app using the cli.</AlertDescription>
</Alert>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <Alert className="max-w-md">
            <Terminal />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>You can add components to your app using the cli.</AlertDescription>
          </Alert>
        ),
        code: `<Alert>
  <Terminal />
  <AlertTitle>Heads up!</AlertTitle>
  <AlertDescription>
    You can add components to your app using the cli.
  </AlertDescription>
</Alert>`,
      },
      {
        title: 'All four states',
        group: 'States',
        preview: <AlertStatesDemo />,
        code: `<Alert variant="info"><Info /><AlertTitle>Park opens at 10:00</AlertTitle><AlertDescription>Gates open one hour before the first show.</AlertDescription></Alert>
<Alert variant="success"><CircleCheck /><AlertTitle>Booking confirmed</AlertTitle><AlertDescription>We sent your tickets to your email.</AlertDescription></Alert>
<Alert variant="warning"><TriangleAlert /><AlertTitle>Long waits expected</AlertTitle><AlertDescription>Saturday is busy. Book a time slot to skip the queue.</AlertDescription></Alert>
<Alert variant="error"><CircleAlert /><AlertTitle>Payment failed</AlertTitle><AlertDescription>Your card was declined. Try another payment method.</AlertDescription></Alert>`,
      },
      {
        title: 'State reference',
        group: 'States',
        preview: <AlertStateTable />,
        code: `// every state reads three Theme tokens
// background    --feedback-<state>-subtle
// border        --feedback-<state>-border
// text + icon   --feedback-<state>-text
// state = info | success | warning | error`,
      },
      {
        title: 'With actions',
        group: 'States',
        preview: (
          <div className="flex w-full max-w-md flex-col gap-3">
            <Alert variant="warning">
              <TriangleAlert />
              <AlertTitle>Your session expires in 2 minutes</AlertTitle>
              <AlertDescription>Extend it to keep your cart.</AlertDescription>
              <AlertAction>
                <Button size="sm" variant="ghost">Stay signed in</Button>
                <Button size="sm" variant="link">Sign out</Button>
              </AlertAction>
            </Alert>
            <Alert variant="error">
              <CircleAlert />
              <AlertTitle>We could not save your changes</AlertTitle>
              <AlertDescription>Check your connection and try again.</AlertDescription>
              <AlertAction>
                <Button size="sm" variant="ghost">Try again</Button>
                <Button size="sm" variant="link">Contact support</Button>
              </AlertAction>
            </Alert>
          </div>
        ),
        code: `<Alert variant="warning">
  <TriangleAlert />
  <AlertTitle>Your session expires in 2 minutes</AlertTitle>
  <AlertDescription>Extend it to keep your cart.</AlertDescription>
  <AlertAction>
    <Button size="sm" variant="ghost">Stay signed in</Button>
    <Button size="sm" variant="link">Sign out</Button>
  </AlertAction>
</Alert>`,
      },
      {
        title: 'Dismissible',
        group: 'States',
        preview: <DismissibleAlertDemo />,
        code: `const [open, setOpen] = useState(true)

{open && (
  <Alert variant="success" onDismiss={() => setOpen(false)}>
    <CircleCheck />
    <AlertTitle>Profile saved</AlertTitle>
  </Alert>
)}`,
      },
      {
        title: 'Title only and description only',
        group: 'States',
        preview: (
          <div className="flex w-full max-w-md flex-col gap-3">
            <Alert variant="info"><Info /><AlertTitle>Tickets are valid for one day</AlertTitle></Alert>
            <Alert variant="success"><CircleCheck /><AlertDescription>Your email address was verified.</AlertDescription></Alert>
          </div>
        ),
        code: `<Alert variant="info"><Info /><AlertTitle>Tickets are valid for one day</AlertTitle></Alert>
<Alert variant="success"><CircleCheck /><AlertDescription>Your email address was verified.</AlertDescription></Alert>`,
      },
      {
        title: 'In context: checkout',
        group: 'Examples',
        preview: <CheckoutAlertDemo />,
        code: `<Card>
  <CardHeader><CardTitle>Checkout</CardTitle></CardHeader>
  <CardContent className="flex flex-col gap-3">
    <Alert variant="warning">...</Alert>
    <Field>...</Field>
    <Alert variant="error">...</Alert>
  </CardContent>
</Card>`,
      },
      {
        title: 'Destructive',
        preview: (
          <Alert variant="destructive" className="max-w-md">
            <TriangleAlert />
            <AlertTitle>Payment failed</AlertTitle>
            <AlertDescription>Your card was declined. Please try another payment method.</AlertDescription>
          </Alert>
        ),
        code: `<Alert variant="destructive">
  <TriangleAlert />
  <AlertTitle>Payment failed</AlertTitle>
  <AlertDescription>
    Your card was declined. Please try another payment method.
  </AlertDescription>
</Alert>`,
      },
    ],
  },
  {
    id: 'dialog',
    title: 'Dialog',
    description: 'A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.',
    deps: 'radix-ui lucide-react',
    file: 'dialog',
    usage: `import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

<Dialog>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Are you absolutely sure?</DialogTitle>
      <DialogDescription>This action cannot be undone.</DialogDescription>
    </DialogHeader>
  </DialogContent>
</Dialog>`,
    examples: [
      {
        title: 'Edit profile',
        preview: (
          <Dialog>
            <DialogTrigger asChild><Button variant="outline">Edit Profile</Button></DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Edit profile</DialogTitle>
                <DialogDescription>Make changes to your profile here. Click save when you are done.</DialogDescription>
              </DialogHeader>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="dlg-name">Name</FieldLabel>
                  <Input id="dlg-name" defaultValue="Pedro Duarte" />
                </Field>
                <Field>
                  <FieldLabel htmlFor="dlg-username">Username</FieldLabel>
                  <Input id="dlg-username" defaultValue="@peduarte" />
                </Field>
              </FieldGroup>
              <DialogFooter><Button type="submit">Save changes</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        ),
        code: `<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Edit Profile</Button>
  </DialogTrigger>
  <DialogContent className="sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>
        Make changes to your profile here. Click save when you are done.
      </DialogDescription>
    </DialogHeader>
    <FieldGroup>
      <Field>
        <FieldLabel htmlFor="name">Name</FieldLabel>
        <Input id="name" defaultValue="Pedro Duarte" />
      </Field>
    </FieldGroup>
    <DialogFooter>
      <Button type="submit">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
      },
    ],
  },
  {
    id: 'tooltip',
    title: 'Tooltip',
    description: 'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.',
    deps: 'radix-ui',
    file: 'tooltip',
    usage: `import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

<Tooltip>
  <TooltipTrigger>Hover</TooltipTrigger>
  <TooltipContent>Add to library</TooltipContent>
</Tooltip>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <Tooltip>
            <TooltipTrigger asChild><Button variant="outline">Hover</Button></TooltipTrigger>
            <TooltipContent>Add to library</TooltipContent>
          </Tooltip>
        ),
        code: `<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="outline">Hover</Button>
  </TooltipTrigger>
  <TooltipContent>Add to library</TooltipContent>
</Tooltip>`,
      },
    ],
  },
  {
    id: 'dropdown-menu',
    title: 'Dropdown Menu',
    description: 'Displays a menu to the user, such as a set of actions or functions, triggered by a button.',
    deps: 'radix-ui lucide-react',
    file: 'dropdown-menu',
    usage: `import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

<DropdownMenu>
  <DropdownMenuTrigger>Open</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button variant="outline">Open</Button></DropdownMenuTrigger>
            <DropdownMenuContent className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
        code: `<DropdownMenu>
  <DropdownMenuTrigger asChild>
    <Button variant="outline">Open</Button>
  </DropdownMenuTrigger>
  <DropdownMenuContent className="w-56">
    <DropdownMenuLabel>My Account</DropdownMenuLabel>
    <DropdownMenuSeparator />
    <DropdownMenuItem>Profile</DropdownMenuItem>
    <DropdownMenuItem>Billing</DropdownMenuItem>
    <DropdownMenuItem>Settings</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
      },
    ],
  },
  {
    id: 'accordion',
    title: 'Accordion',
    description: 'A vertically stacked set of interactive headings that each reveal a section of content.',
    deps: 'radix-ui lucide-react',
    file: 'accordion',
    usage: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

<Accordion type="single" collapsible>
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
  </AccordionItem>
</Accordion>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <Accordion type="single" collapsible defaultValue="item-1" className="w-full max-w-md">
            <AccordionItem value="item-1">
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Is it themeable?</AccordionTrigger>
              <AccordionContent>Yes. It reads the shadcn variables, which map to the Figma theme tokens.</AccordionContent>
            </AccordionItem>
          </Accordion>
        ),
        code: `<Accordion type="single" collapsible defaultValue="item-1">
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>
      Yes. It adheres to the WAI-ARIA design pattern.
    </AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Is it themeable?</AccordionTrigger>
    <AccordionContent>
      Yes. It reads the shadcn variables, which map to the Figma theme tokens.
    </AccordionContent>
  </AccordionItem>
</Accordion>`,
      },
    ],
  },
  {
    id: 'avatar',
    title: 'Avatar',
    description: 'An image element with a fallback for representing the user.',
    deps: 'radix-ui',
    file: 'avatar',
    usage: `import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

<Avatar>
  <AvatarImage src="https://github.com/shadcn.png" />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>`,
    examples: [
      {
        title: 'Fallback',
        preview: (
          <>
            <Avatar><AvatarFallback>LL</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>NK</AvatarFallback></Avatar>
            <Avatar className="size-12"><AvatarFallback>AB</AvatarFallback></Avatar>
          </>
        ),
        code: `<Avatar>
  <AvatarFallback>LL</AvatarFallback>
</Avatar>`,
      },
    ],
  },
  {
    id: 'separator',
    title: 'Separator',
    description: 'Visually or semantically separates content.',
    deps: 'radix-ui',
    file: 'separator',
    usage: `import { Separator } from "@/components/ui/separator"

<Separator />`,
    examples: [
      {
        title: 'Default',
        preview: (
          <div className="w-full max-w-sm">
            <div className="flex flex-col gap-1">
              <h4 className="text-sm leading-none font-medium">Land of Legends</h4>
              <p className="text-sm text-muted-foreground">An open-source UI kit.</p>
            </div>
            <Separator className="my-4" />
            <div className="flex h-5 items-center gap-4 text-sm">
              <div>Docs</div>
              <Separator orientation="vertical" />
              <div>Components</div>
              <Separator orientation="vertical" />
              <div>Foundations</div>
            </div>
          </div>
        ),
        code: `<div className="flex flex-col gap-1">
  <h4 className="text-sm leading-none font-medium">Land of Legends</h4>
  <p className="text-sm text-muted-foreground">An open-source UI kit.</p>
</div>
<Separator className="my-4" />
<div className="flex h-5 items-center gap-4 text-sm">
  <div>Docs</div>
  <Separator orientation="vertical" />
  <div>Components</div>
</div>`,
      },
    ],
  },
  {
    id: 'table',
    title: 'Table',
    description: 'A responsive table component.',
    deps: '',
    file: 'table',
    usage: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>INV001</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
    examples: [
      {
        title: 'Default',
        preview: (
          <Table className="max-w-xl">
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[['INV001', 'Paid', '$250.00'], ['INV002', 'Pending', '$150.00'], ['INV003', 'Unpaid', '$350.00']].map(([a, b, c]) => (
                <TableRow key={a}>
                  <TableCell className="font-medium">{a}</TableCell>
                  <TableCell>{b}</TableCell>
                  <TableCell className="text-right">{c}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ),
        code: `<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Status</TableHead>
      <TableHead className="text-right">Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell className="font-medium">INV001</TableCell>
      <TableCell>Paid</TableCell>
      <TableCell className="text-right">$250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>`,
      },
    ],
  },
  {
    id: 'skeleton',
    title: 'Skeleton',
    description: 'Use to show a placeholder while content is loading.',
    deps: '',
    file: 'skeleton',
    usage: `import { Skeleton } from "@/components/ui/skeleton"

<Skeleton className="h-[20px] w-[100px] rounded-full" />`,
    examples: [
      {
        title: 'Card',
        preview: (
          <div className="flex items-center gap-4">
            <Skeleton className="size-12 rounded-full" />
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-[250px]" />
              <Skeleton className="h-4 w-[200px]" />
            </div>
          </div>
        ),
        code: `<div className="flex items-center gap-4">
  <Skeleton className="size-12 rounded-full" />
  <div className="flex flex-col gap-2">
    <Skeleton className="h-4 w-[250px]" />
    <Skeleton className="h-4 w-[200px]" />
  </div>
</div>`,
      },
    ],
  },
]

// Components that exist in the Figma kits: the Website UI Kit has all of them except Drawer;
// the App UI Kit has the subset below. Table is not in either kit, so it is not documented.
const APP = new Set([
  'accordion', 'alert', 'alert-dialog', 'aspect-ratio', 'avatar', 'badge', 'button', 'button-group', 'carousel', 'checkbox',
  'date-picker', 'dialog', 'drawer', 'empty', 'field', 'input', 'input-group', 'input-otp', 'item', 'popover', 'progress',
  'radio-group', 'select', 'separator', 'skeleton', 'slider', 'spinner', 'switch', 'tabs', 'textarea',
])

// Not checked against the Figma kits yet, so they carry no kit tag.
const NOT_IN_KITS = new Set(['table', 'data-table', 'native-select', 'typography', 'toggle', 'toggle-group', 'kbd', 'label', 'scroll-area', 'sheet', 'hover-card', 'menubar', 'resizable', 'sidebar', 'chart'])
// Project layer: in the Figma kits but not part of shadcn. Which kit has them is decided in PROJECT_KITS.
export const PROJECT_KITS: Record<string, Platform[]> = { counter: ['Web', 'App'], stepper: ['Web', 'App'], 'navigation-bar': ['Web', 'App'], footer: ['Web'], 'bottom-nav': ['Web', 'App'], 'selection-bar': ['Web'] }

function DismissibleAlertDemo() {
  const [open, setOpen] = useState(true)
  return open ? (
    <Alert variant="success" className="max-w-md" onDismiss={() => setOpen(false)}>
      <CircleCheck />
      <AlertTitle>Profile saved</AlertTitle>
      <AlertDescription>Your changes are live.</AlertDescription>
    </Alert>
  ) : (
    <Button variant="outline" onClick={() => setOpen(true)}>Show again</Button>
  )
}

function CheckoutAlertDemo() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Checkout</CardTitle>
        <CardDescription>2 adults, 1 child, Saturday</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Alert variant="warning">
          <TriangleAlert />
          <AlertTitle>Saturday is busy</AlertTitle>
          <AlertDescription>Only 12 tickets are left for this day.</AlertDescription>
        </Alert>
        <Field>
          <FieldLabel htmlFor="co-email">Email</FieldLabel>
          <Input id="co-email" defaultValue="you@example" aria-invalid />
        </Field>
        <Alert variant="error">
          <CircleAlert />
          <AlertTitle>Check your email address</AlertTitle>
          <AlertDescription>It looks like the domain is missing.</AlertDescription>
        </Alert>
      </CardContent>
      <CardFooter>
        <Button>Pay now</Button>
      </CardFooter>
    </Card>
  )
}

export const registry: Item[] = [...items.filter((i) => i.id !== 'table'), ...extra, ...toggleItems, ...moreItems, ...newItems, ...projectItems, ...blockItems, ...cardItems, ...pageItems, ...extraItems, ...mobileItems]
  .map((i) => (i.id === 'dialog' ? { ...i, examples: [...i.examples, ...dialogExamples()] } : i))
  .map((i) => (componentProps[i.id] ? { ...i, props: componentProps[i.id] } : i))
  .map((i) => (stateExamples[i.id] ? { ...i, examples: [...i.examples, ...stateExamples[i.id]] } : i))
  .map((i) => ({ ...i, platforms: PROJECT_KITS[i.id] ?? (MOBILE_IDS.has(i.id) ? ['App'] : BLOCK_IDS.has(i.id) || PAGE_IDS.has(i.id) || EXTRA_IDS.has(i.id) ? [] : [...(i.id === 'drawer' || NOT_IN_KITS.has(i.id) ? [] : ['Web']), ...(APP.has(i.id) ? ['App'] : [])]) as Platform[] }))
  .sort((a, b) => a.title.localeCompare(b.title))
export const byId: Record<string, Item> = Object.fromEntries(registry.map((i) => [i.id, i]))
