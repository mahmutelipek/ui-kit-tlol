import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Stepper } from '@/components/project/stepper'
import { CartItem } from '@/components/blocks/cart-item'
import { CheckoutBar } from '@/components/blocks/checkout-bar'
import { ContactForm } from '@/components/blocks/contact-form'
import { CouponForm } from '@/components/blocks/coupon-form'
import { GuestForm } from '@/components/blocks/guest-form'
import { LoginForm } from '@/components/blocks/login-form'
import { OrderCard } from '@/components/blocks/order-card'
import { OrderConfirmation } from '@/components/blocks/order-confirmation'
import { OrderSummary } from '@/components/blocks/order-summary'
import { PaymentForm } from '@/components/blocks/payment-form'
import { Price } from '@/components/blocks/price'
import { ProductCard } from '@/components/blocks/product-card'
import { SectionHeader } from '@/components/blocks/section-header'
import { SignupForm } from '@/components/blocks/signup-form'
import { VariantPicker } from '@/components/blocks/variant-picker'
import type { Item } from '@/lib/registry'

// Sample pictures are drawn here, so the examples need no files and no network.
export const pic = (a: string, b: string) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/><circle cx="240" cy="60" r="34" fill="#fff" fill-opacity=".35"/><path d="M0 200 L90 110 L150 160 L220 90 L320 200 Z" fill="#fff" fill-opacity=".3"/></svg>`)}`
// Links inside the examples keep the kit's focus ring.
const link = 'rounded-sm underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)'
const family = pic('#6d5bd0', '#f6a5c0')
const day = pic('#2f80ed', '#9be7ff')

const tickets = [
  { value: 'day', label: 'Day ticket', description: 'One park day, any weekday', price: { amount: 27 } },
  { value: 'family', label: 'Family card', description: '3 or 4 people', price: { amount: 27, compareAt: 30 } },
  { value: 'year', label: 'Annual pass', description: 'Unlimited visits for 12 months', price: { amount: 120 }, disabled: true },
]

function ProductCardDemo() {
  const [v, setV] = useState('day')
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <ProductCard
        image={{ src: family }} badge={<Badge color="purple" appearance="solid">Annually</Badge>} meta="12:00 - 16:00"
        title="Family Card (3/4 pax)" price={{ amount: 27, compareAt: 30 }}
        features={[{ label: 'Available for all-inclusive guests' }, { label: 'Fast track access' }, { label: 'Burger menu', included: false }]}
      />
      <ProductCard image={{ src: day }} title="Day ticket" description="Choose the kind of ticket you want." price={{ amount: 27 }} actionLabel="Add to cart">
        <VariantPicker label="Ticket type" appearance="chips" value={v} onValueChange={setV} options={[{ value: 'day', label: 'Adult' }, { value: 'kid', label: 'Child' }, { value: 'old', label: 'Senior' }]} />
      </ProductCard>
    </div>
  )
}

function VariantDemo() {
  const [v, setV] = useState('family')
  const [d, setD] = useState('sat')
  return (
    <div className="flex w-full max-w-md flex-col gap-6">
      <VariantPicker label="Ticket type" value={v} onValueChange={setV} options={tickets} />
      <VariantPicker label="Day" appearance="chips" value={d} onValueChange={setD} options={[{ value: 'fri', label: 'Fri 14' }, { value: 'sat', label: 'Sat 15' }, { value: 'sun', label: 'Sun 16' }, { value: 'mon', label: 'Mon 17', disabled: true }]} />
    </div>
  )
}

function CartDemo() {
  const [a, setA] = useState(2)
  const [items, setItems] = useState(['fast', 'swim'])
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      {items.includes('fast') && <CartItem image={{ src: day }} title="Fast track" description="Thu, 13 Aug 2026" quantity={a} onQuantityChange={setA} price={{ amount: 27 * a, compareAt: 30 * a }} onRemove={() => setItems((x) => x.filter((i) => i !== 'fast'))} />}
      {items.includes('swim') && <CartItem image={{ src: family }} title="Dolphin swim" description="Thu, 13 Aug 2026 - 16:30" quantity={1} price={{ amount: 27 }} onRemove={() => setItems((x) => x.filter((i) => i !== 'swim'))} />}
      {items.length === 0 && <Button variant="outline" onClick={() => setItems(['fast', 'swim'])}>Put the items back</Button>}
    </div>
  )
}

function CouponDemo() {
  const [code, setCode] = useState('')
  const [state, setState] = useState<'idle' | 'applied' | 'error'>('idle')
  return (
    <CouponForm
      className="w-full max-w-sm" value={code} onValueChange={(v) => { setCode(v); setState('idle') }}
      applied={state === 'applied'} error={state === 'error' ? 'This code is not valid.' : undefined}
      onApply={(c) => setState(c.toUpperCase() === 'LEGEND10' ? 'applied' : 'error')} onRemove={() => { setCode(''); setState('idle') }}
    />
  )
}

const lines = [{ id: 'a', label: 'Day ticket', detail: '2 adults, 1 child', amount: 81 }, { id: 'b', label: 'Fast track', detail: '1 piece', amount: 27 }]
const discounts = [{ id: 'd1', label: 'App exclusive extras', amount: 10 }, { id: 'd2', label: 'Coupon discount', amount: 10 }]

function SummaryDemo() {
  const [code, setCode] = useState('LEGEND10')
  return (
    <OrderSummary className="w-full max-w-sm" lines={lines} discounts={discounts} footer={<Button className="w-full">Pay now</Button>}>
      <CouponForm value={code} onValueChange={setCode} applied onApply={() => {}} onRemove={() => setCode('')} />
    </OrderSummary>
  )
}

function CheckoutFlowDemo() {
  const [step, setStep] = useState(0)
  const labels = ['Tickets', 'Guests', 'Payment', 'Done']
  const last = step === 3
  return (
    <div className="flex h-[620px] w-full max-w-md flex-col overflow-hidden rounded-xl border bg-background">
      <div className="px-4 pt-4"><Stepper steps={labels.map((label) => ({ label }))} current={step} /></div>
      <div className="flex-1 overflow-y-auto p-4">
        {step === 0 && <div className="flex flex-col gap-4"><SectionHeader title="Choose your ticket" /><VariantPicker label="Ticket type" value="family" options={tickets} /><CartItem title="Family card" description="Sat, 15 Aug" quantity={1} price={{ amount: 27, compareAt: 30 }} /></div>}
        {step === 1 && <div className="flex flex-col gap-4"><ContactForm title="Contact details" description="We send the tickets to this address." /><GuestForm id="guests" guests={[{ id: 'a1', label: 'Adult 1 (12+)' }, { id: 'c1', label: 'Child 1 (4-11)' }]} /></div>}
        {step === 2 && <PaymentForm methods={[{ id: 'card', label: 'Credit card' }, { id: 'alt', label: 'Other', kind: 'redirect', notice: 'You will be redirected to complete your payment.' }]} consents={[{ id: 'rules', label: 'I have read the park rules and agree', required: true }]} />}
        {last && <OrderConfirmation title="Payment received" description="Your tickets are in your account." reference="TL-208841"><Button>View tickets</Button><Button variant="outline" onClick={() => setStep(0)}>Start again</Button></OrderConfirmation>}
      </div>
      {!last && <CheckoutBar amount={27} compareAt={30} actionLabel={step === 2 ? 'Pay' : 'Continue'} onAction={() => setStep(step + 1)} />}
    </div>
  )
}

export const BLOCK_IDS = new Set(['price', 'section-header', 'product-card', 'variant-picker', 'cart-item', 'coupon-form', 'order-summary', 'checkout-bar', 'contact-form', 'guest-form', 'payment-form', 'order-confirmation', 'login-form', 'signup-form', 'order-card', 'checkout-flow', 'content-card', 'info-card'])

export const blockItems: Item[] = [
  {
    id: 'checkout-flow', title: 'Checkout Flow', file: '', deps: '',
    description: 'How the blocks fit together: choose, enter guests, pay, confirm. A pattern to copy, not a component to install.',
    usage: `// One page per step, a Stepper on top and a CheckoutBar at the bottom.
<Stepper steps={steps} current={step} />
{step === 0 && <VariantPicker ... />}
{step === 1 && <><ContactForm id="contact" /><GuestForm guests={guests} /></>}
{step === 2 && <PaymentForm methods={methods} />}
{step === 3 && <OrderConfirmation reference={order.id} />}
<CheckoutBar amount={total} actionLabel="Continue" onAction={next} />`,
    examples: [{ title: 'Four steps', preview: <CheckoutFlowDemo />, code: `const [step, setStep] = useState(0)

<Stepper steps={[{ label: "Tickets" }, { label: "Guests" }, { label: "Payment" }, { label: "Done" }]} current={step} />
{step === 0 && <VariantPicker label="Ticket type" options={tickets} />}
{step === 1 && <GuestForm guests={guests} />}
{step === 2 && <PaymentForm methods={methods} />}
{step === 3 && <OrderConfirmation reference="TL-208841" />}
{step < 3 && <CheckoutBar amount={27} actionLabel="Continue" onAction={() => setStep(step + 1)} />}` }],
  },
  {
    id: 'price', title: 'Price', file: 'price', deps: '',
    description: 'A price with an optional old price and a discount badge. The percentage is computed from the two prices.',
    usage: `import { Price } from "@/components/blocks/price"

<Price amount={27} compareAt={30} currency="EUR" />`,
    examples: [
      { title: 'Default', preview: <div className="flex flex-col items-start gap-4"><Price amount={27} /><Price amount={27} compareAt={30} /><Price amount={19.9} compareAt={24.9} currency="USD" locale="en-US" /></div>, code: `<Price amount={27} />\n<Price amount={27} compareAt={30} />\n<Price amount={19.9} compareAt={24.9} currency="USD" locale="en-US" />` },
      { title: 'Sizes', preview: <div className="flex flex-col items-start gap-4"><Price amount={27} compareAt={30} size="sm" /><Price amount={27} compareAt={30} /><Price amount={27} compareAt={30} size="lg" /></div>, code: `<Price amount={27} compareAt={30} size="sm" />\n<Price amount={27} compareAt={30} size="lg" />` },
    ],
  },
  {
    id: 'section-header', title: 'Section Header', file: 'section-header', deps: '',
    description: 'A title with a short accent bar and an optional action. Opens every section of a page.',
    usage: `import { SectionHeader } from "@/components/blocks/section-header"

<SectionHeader title="Events" actionLabel="See all" actionHref="#/events" />`,
    examples: [{ title: 'Default', align: 'start', preview: <div className="flex w-full max-w-md flex-col gap-6"><SectionHeader title="Events" actionLabel="See all" actionHref="#/" /><SectionHeader as="h3" title="Choose your ticket" description="Prices change with the date you pick." /></div>, code: `<SectionHeader title="Events" actionLabel="See all" actionHref="#/events" />\n<SectionHeader as="h3" title="Choose your ticket" description="Prices change with the date you pick." />` }],
  },
  {
    id: 'product-card', title: 'Product Card', file: 'product-card', deps: '',
    description: 'A product with image, price and one main action. Put variants and quantity inside it as children.',
    usage: `import { ProductCard } from "@/components/blocks/product-card"

<ProductCard
  image={{ src: "/family.jpg", alt: "" }}
  title="Family Card"
  price={{ amount: 27, compareAt: 30 }}
  onAction={() => addToCart()}
/>`,
    examples: [
      { title: 'Default', align: 'start', preview: <ProductCardDemo />, code: `<ProductCard image={{ src }} badge={<Badge>Annually</Badge>} meta="12:00 - 16:00"\n  title="Family Card (3/4 pax)" price={{ amount: 27, compareAt: 30 }}\n  features={[{ label: "Fast track access" }, { label: "Burger menu", included: false }]} />\n\n<ProductCard image={{ src }} title="Day ticket" price={{ amount: 27 }} actionLabel="Add to cart">\n  <VariantPicker label="Ticket type" appearance="chips" options={options} />\n</ProductCard>` },
      { title: 'Horizontal', align: 'start', preview: <ProductCard className="w-full max-w-lg" orientation="horizontal" image={{ src: day }} title="Day ticket" description="Valid for one visit on the day you choose." price={{ amount: 27 }} actionLabel="Select" />, code: `<ProductCard orientation="horizontal" image={{ src }} title="Day ticket"\n  description="Valid for one visit on the day you choose." price={{ amount: 27 }} />` },
      { title: 'Loading and disabled', align: 'start', preview: <div className="flex w-full max-w-md gap-4"><ProductCard className="flex-1" title="Day ticket" price={{ amount: 27 }} actionLoading /><ProductCard className="flex-1" title="Sold out" price={{ amount: 27 }} actionDisabled actionLabel="Sold out" /></div>, code: `<ProductCard title="Day ticket" price={{ amount: 27 }} actionLoading />\n<ProductCard title="Sold out" price={{ amount: 27 }} actionDisabled actionLabel="Sold out" />` },
    ],
  },
  {
    id: 'variant-picker', title: 'Variant Picker', file: 'variant-picker', deps: '',
    description: 'Pick one variant of a product: ticket type, date, size. Built on the radio group, so the arrow keys work.',
    usage: `import { VariantPicker } from "@/components/blocks/variant-picker"

<VariantPicker label="Ticket type" value={value} onValueChange={setValue} options={options} />`,
    examples: [{ title: 'Cards and chips', align: 'start', preview: <VariantDemo />, code: `const [type, setType] = useState("family")\n\n<VariantPicker label="Ticket type" value={type} onValueChange={setType}\n  options={[\n    { value: "day", label: "Day ticket", description: "One park day", price: { amount: 27 } },\n    { value: "year", label: "Annual pass", price: { amount: 120 }, disabled: true },\n  ]} />\n\n<VariantPicker label="Day" appearance="chips" options={days} />` }],
  },
  {
    id: 'cart-item', title: 'Cart Item', file: 'cart-item', deps: '',
    description: 'One line of a cart: picture, title, quantity, price and a remove button.',
    usage: `import { CartItem } from "@/components/blocks/cart-item"

<CartItem title="Fast track" description="13 Aug 2026" quantity={1} price={{ amount: 27 }} onRemove={remove} />`,
    examples: [{ title: 'Default', align: 'start', preview: <CartDemo />, code: `<CartItem image={{ src }} title="Fast track" description="Thu, 13 Aug 2026"\n  quantity={qty} onQuantityChange={setQty}\n  price={{ amount: 27 * qty, compareAt: 30 * qty }} onRemove={remove} />` }],
  },
  {
    id: 'coupon-form', title: 'Coupon Form', file: 'coupon-form', deps: '',
    description: 'A promo code field with an apply button, an error line and an applied state. Try LEGEND10.',
    usage: `import { CouponForm } from "@/components/blocks/coupon-form"

<CouponForm value={code} onValueChange={setCode} onApply={apply} applied={applied} error={error} />`,
    examples: [{ title: 'Default', preview: <CouponDemo />, code: `<CouponForm\n  value={code}\n  onValueChange={setCode}\n  onApply={(c) => check(c)}\n  onRemove={clear}\n  applied={state === "applied"}\n  error={state === "error" ? "This code is not valid." : undefined}\n/>` }],
  },
  {
    id: 'order-summary', title: 'Order Summary', file: 'order-summary', deps: '',
    description: 'The lines, discounts and total of an order. The total is computed from the lines, so it cannot drift.',
    usage: `import { OrderSummary } from "@/components/blocks/order-summary"

<OrderSummary lines={lines} discounts={discounts} footer={<Button>Pay now</Button>} />`,
    examples: [{ title: 'Default', preview: <SummaryDemo />, code: `<OrderSummary\n  lines={[{ id: "a", label: "Day ticket", detail: "2 adults, 1 child", amount: 81 }]}\n  discounts={[{ id: "d1", label: "Coupon discount", amount: 10 }]}\n  footer={<Button className="w-full">Pay now</Button>}\n>\n  <CouponForm ... />\n</OrderSummary>` }],
  },
  {
    id: 'checkout-bar', title: 'Checkout Bar', file: 'checkout-bar', deps: '',
    description: 'The bar at the bottom of a checkout step: what you pay and the button to go on.',
    usage: `import { CheckoutBar } from "@/components/blocks/checkout-bar"

<CheckoutBar amount={27} actionLabel="Continue" onAction={next} />`,
    examples: [{ title: 'Default', preview: <div className="w-full max-w-md overflow-hidden rounded-lg border"><CheckoutBar className="static" amount={27} compareAt={30} actionLabel="Continue" /></div>, code: `<CheckoutBar amount={27} compareAt={30} actionLabel="Continue" onAction={next} />\n\n// Submit a form instead\n<form id="guests">...</form>\n<CheckoutBar amount={27} form="guests" actionLabel="Continue" />` }],
  },
  {
    id: 'contact-form', title: 'Contact Form', file: 'contact-form', deps: '',
    description: 'The person who buys: name, surname, email and phone. Add more fields as children.',
    usage: `import { ContactForm } from "@/components/blocks/contact-form"

<ContactForm title="Contact details" errors={errors} onSubmit={save} submitLabel="Save" />`,
    examples: [
      { title: 'Default', align: 'start', preview: <ContactForm className="@container w-full max-w-lg" title="Contact details" description="We send the tickets to this address." submitLabel="Save" onSubmit={(e) => e.preventDefault()} />, code: `<ContactForm title="Contact details" description="We send the tickets to this address." submitLabel="Save" />` },
      { title: 'With errors', align: 'start', preview: <ContactForm className="@container w-full max-w-lg" defaultValues={{ firstName: 'Ada', email: 'ada@' }} errors={{ lastName: 'Enter your last name.', email: 'Enter a valid email address.' }} />, code: `<ContactForm defaultValues={{ firstName: "Ada", email: "ada@" }}\n  errors={{ lastName: "Enter your last name.", email: "Enter a valid email address." }} />` },
    ],
  },
  {
    id: 'guest-form', title: 'Guest Form', file: 'guest-form', deps: '',
    description: 'One card per visitor with name, date of birth and gender. The list of guests comes from the tickets in the cart.',
    usage: `import { GuestForm } from "@/components/blocks/guest-form"

<GuestForm guests={[{ id: "a1", label: "Adult 1 (12+)" }]} errors={errors} />`,
    examples: [{ title: 'Default', align: 'start', preview: <GuestForm className="w-full max-w-lg" guests={[{ id: 'a1', label: 'Adult 1 (12+)', description: 'Same as the buyer? Enter the name again.' }, { id: 'c1', label: 'Child 1 (4-11)' }]} errors={{ 'c1.firstName': 'Enter a first name.' }} />, code: `<GuestForm\n  guests={[\n    { id: "a1", label: "Adult 1 (12+)" },\n    { id: "c1", label: "Child 1 (4-11)" },\n  ]}\n  errors={{ "c1.firstName": "Enter a first name." }}\n  onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget) }}\n/>` }],
  },
  {
    id: 'payment-form', title: 'Payment Form', file: 'payment-form', deps: '',
    description: 'Choose how to pay and enter the card. It collects values only; use your payment provider\'s hosted fields in a real shop.',
    usage: `import { PaymentForm } from "@/components/blocks/payment-form"

<PaymentForm methods={methods} consents={consents} errors={errors} />`,
    examples: [{ title: 'Default', align: 'start', preview: <PaymentForm className="w-full max-w-md" methods={[{ id: 'card', label: 'Credit card' }, { id: 'alt', label: 'Other methods', kind: 'redirect', notice: 'You will be redirected to complete your payment.' }]} consents={[{ id: 'marketing', label: 'I agree to receive offers by email' }, { id: 'rules', label: 'I have read the park rules and agree', required: true }]} errors={{ rules: 'You need to accept the rules.' }} />, code: `<PaymentForm\n  methods={[\n    { id: "card", label: "Credit card" },\n    { id: "alt", label: "Other methods", kind: "redirect", notice: "You will be redirected." },\n  ]}\n  consents={[{ id: "rules", label: "I have read the rules", required: true }]}\n  errors={{ rules: "You need to accept the rules." }}\n/>` }],
  },
  {
    id: 'order-confirmation', title: 'Order Confirmation', file: 'order-confirmation', deps: '',
    description: 'What a person sees after paying: a check mark, a message and the order number.',
    usage: `import { OrderConfirmation } from "@/components/blocks/order-confirmation"

<OrderConfirmation reference="TL-208841"><Button>View tickets</Button></OrderConfirmation>`,
    examples: [{ title: 'Default', preview: <OrderConfirmation title="Payment received" description="Your tickets are in your account and on their way by email." reference="TL-208841"><Button>View tickets</Button><Button variant="outline">Back to home</Button></OrderConfirmation>, code: `<OrderConfirmation title="Payment received" description="Your tickets are in your account." reference="TL-208841">\n  <Button>View tickets</Button>\n  <Button variant="outline">Back to home</Button>\n</OrderConfirmation>` }],
  },
  {
    id: 'login-form', title: 'Login Form', file: 'login-form', deps: '',
    description: 'Sign in with email and password. A slot above the form takes the sign in with Google or Apple buttons.',
    usage: `import { LoginForm } from "@/components/blocks/login-form"

<LoginForm onSubmit={signIn} forgotHref="#/forgot" footer={<>No account? <a href="#/signup">Sign up</a></>} />`,
    examples: [
      { title: 'Default', preview: <LoginForm forgotHref="#/" footer={<span>No account? <a href="#/" className={link}>Sign up</a></span>} onSubmit={(e) => e.preventDefault()} />, code: `<LoginForm forgotHref="#/forgot"\n  footer={<span>No account? <a href="#/signup">Sign up</a></span>}\n  onSubmit={signIn} />` },
      { title: 'With errors', preview: <LoginForm error="The email or password is wrong." errors={{ email: 'Enter a valid email address.' }} />, code: `<LoginForm error="The email or password is wrong." errors={{ email: "Enter a valid email address." }} />` },
    ],
  },
  {
    id: 'signup-form', title: 'Signup Form', file: 'signup-form', deps: '',
    description: 'Create an account: name, email, password and the terms checkbox.',
    usage: `import { SignupForm } from "@/components/blocks/signup-form"

<SignupForm onSubmit={signUp} termsLabel={<>I accept the <a href="#/terms">terms</a></>} />`,
    examples: [{ title: 'Default', preview: <SignupForm termsLabel={<span>I accept the <a href="#/" className={link}>terms of use</a></span>} errors={{ terms: 'Accept the terms to continue.' }} footer={<span>Have an account? <a href="#/" className={link}>Sign in</a></span>} />, code: `<SignupForm\n  termsLabel={<span>I accept the <a href="#/terms">terms of use</a></span>}\n  errors={{ terms: "Accept the terms to continue." }}\n  onSubmit={signUp}\n/>` }],
  },
  {
    id: 'order-card', title: 'Order Card', file: 'order-card', deps: '',
    description: 'One order in a list: number, date, status, total and a button to open it.',
    usage: `import { OrderCard } from "@/components/blocks/order-card"

<OrderCard reference="TL-208841" date="13 Aug 2026" status={{ label: "Paid", color: "green" }} total={81} onAction={open} />`,
    examples: [{ title: 'Default', align: 'start', preview: <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2"><OrderCard reference="TL-208841" date="13 Aug 2026" summary="2 adults, 1 child" status={{ label: 'Paid', color: 'green' }} total={81} onAction={() => {}} /><OrderCard reference="TL-208790" date="2 Aug 2026" summary="1 adult" status={{ label: 'Refunded', color: 'neutral' }} total={27} onAction={() => {}} /></div>, code: `<OrderCard reference="TL-208841" date="13 Aug 2026" summary="2 adults, 1 child"\n  status={{ label: "Paid", color: "green" }} total={81} onAction={open} />` }],
  },
]
