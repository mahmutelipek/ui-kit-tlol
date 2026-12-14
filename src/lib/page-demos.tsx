// The demos of the page blocks. This file is loaded only when a page block is opened, so recharts and the page blocks stay out of the first load.
import { useState } from 'react'
import { BellIcon, ChromeIcon, GithubIcon, SlackIcon, FigmaIcon, CreditCardIcon, HomeIcon, LayoutDashboardIcon, PackageIcon, SettingsIcon, SparklesIcon, UsersIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu'
import { BillingPage } from '@/components/blocks/pages/billing-page'
import { IntegrationsPage } from '@/components/blocks/pages/integrations-page'
import { NotificationSettings } from '@/components/blocks/pages/notification-settings'
import { TeamMembers } from '@/components/blocks/pages/team-members'
import { AccountSettings } from '@/components/blocks/pages/account-settings'
import { AppShell } from '@/components/blocks/pages/app-shell'
import { CartPage, type CartLine } from '@/components/blocks/pages/cart-page'
import { CheckoutPage } from '@/components/blocks/pages/checkout-page'
import { Dashboard } from '@/components/blocks/pages/dashboard'
import { ForgotPassword } from '@/components/blocks/pages/forgot-password'
import { LoginPage } from '@/components/blocks/pages/login-page'
import { LoginSplit } from '@/components/blocks/pages/login-split'
import { OrderSuccessPage } from '@/components/blocks/pages/order-success-page'
import { OrdersPage } from '@/components/blocks/pages/orders-page'
import { OtpVerify } from '@/components/blocks/pages/otp-verify'
import { PricingPlans } from '@/components/blocks/pages/pricing-plans'
import { ProductDetail } from '@/components/blocks/pages/product-detail'
import { ProductList } from '@/components/blocks/pages/product-list'
import { SignupPage } from '@/components/blocks/pages/signup-page'
import { SignupSplit } from '@/components/blocks/pages/signup-split'
import { ContactForm } from '@/components/blocks/contact-form'
import { CouponForm } from '@/components/blocks/coupon-form'
import { PaymentForm } from '@/components/blocks/payment-form'
import { VariantPicker } from '@/components/blocks/variant-picker'
import { pic } from '@/lib/registry-blocks'

const link = 'rounded-sm underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-(--focus-ring)'
const logo = <><SparklesIcon className="size-5" /><span>Acme</span></>
const legal = <>By continuing you agree to the <a className={link} href="#">terms</a> and the <a className={link} href="#">privacy policy</a>.</>
const hero = pic('#3b2f8f', '#e56aa6')
const sea = pic('#0f8b8d', '#9be7ff')
const sun = pic('#f59e0b', '#fde68a')
const plum = pic('#6d5bd0', '#f6a5c0')

export const LoginPageDemo = () => <LoginPage logo={logo} legal={legal} form={{ onSubmit: (e) => e.preventDefault() }} />
export const SignupPageDemo = () => <SignupPage logo={logo} legal={legal} form={{ onSubmit: (e) => e.preventDefault() }} />
export const LoginSplitDemo = () => <LoginSplit logo={logo} image={{ src: hero }} form={{ onSubmit: (e) => e.preventDefault() }} />
export const SignupSplitDemo = () => <SignupSplit logo={logo} image={{ src: sea }} form={{ onSubmit: (e) => e.preventDefault() }} />
export const OtpVerifyDemo = () => {
  const [err, setErr] = useState<string>()
  return <OtpVerify sentTo="ada@example.com" error={err} onVerify={(c) => setErr(c === '123456' ? undefined : 'That code is not right.')} onResend={() => setErr(undefined)} />
}
export const ForgotPasswordDemo = () => {
  const [sent, setSent] = useState(false)
  return <ForgotPassword logo={logo} sent={sent} onSubmit={() => setSent(true)} />
}

const nav = [
  { label: 'Platform', items: [
    { label: 'Dashboard', icon: <LayoutDashboardIcon />, href: '#', active: true },
    { label: 'Orders', icon: <PackageIcon />, href: '#', badge: '12' },
    { label: 'Customers', icon: <UsersIcon />, href: '#' },
  ] },
  { label: 'Account', items: [
    { label: 'Billing', icon: <CreditCardIcon />, href: '#' },
    { label: 'Settings', icon: <SettingsIcon />, href: '#', children: [{ label: 'General', href: '#' }, { label: 'Team', href: '#' }] },
  ] },
]
const user = { name: 'Ada Lovelace', email: 'ada@example.com' }
const userMenu = <><DropdownMenuItem>Profile</DropdownMenuItem><DropdownMenuItem>Billing</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuItem>Sign out</DropdownMenuItem></>

export const AppShellDemo = () => (
  <AppShell brand={logo} groups={nav} user={user} userMenu={userMenu} breadcrumb={[{ label: 'Platform', href: '#' }, { label: 'Dashboard' }]} actions={<Button variant="outline" size="icon" aria-label="Notifications"><BellIcon /></Button>}>
    <div className="grid flex-1 gap-4 p-4 @md:grid-cols-3">
      {[0, 1, 2].map((i) => <div key={i} className="aspect-video rounded-xl bg-muted/60" />)}
      <div className="min-h-40 rounded-xl bg-muted/60 @md:col-span-3" />
    </div>
  </AppShell>
)

export const DashboardDemo = () => (
  <Dashboard
    brand={logo} groups={nav} user={user} userMenu={userMenu} breadcrumb={[{ label: 'Platform', href: '#' }, { label: 'Dashboard' }]}
    defaultOpen={false}
    stats={[
      { label: 'Revenue', value: '$48,200', change: '+12%', note: 'vs last month' },
      { label: 'Orders', value: '1,284', change: '+4%', note: 'vs last month' },
      { label: 'Refunds', value: '23', change: '+9%', trend: 'down', note: 'vs last month' },
      { label: 'Visitors', value: '32,910', change: '+18%', note: 'vs last month' },
    ]}
    chart={{
      title: 'Orders by month', description: 'Online and in person.', series: [{ key: 'online', label: 'Online' }, { key: 'shop', label: 'In person' }],
      data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((label, i) => ({ label, online: [120, 150, 180, 140, 210, 240][i], shop: [60, 70, 55, 80, 90, 85][i] })),
    }}
    orders={{
      title: 'Latest orders', description: 'The five most recent.',
      rows: [
        { id: 'A-1042', customer: 'Grace Hopper', date: '12 Jun', total: '$120.00', status: { label: 'Paid', color: 'green' } },
        { id: 'A-1041', customer: 'Alan Turing', date: '11 Jun', total: '$64.50', status: { label: 'Pending', color: 'amber' } },
        { id: 'A-1040', customer: 'Katherine Johnson', date: '11 Jun', total: '$212.00', status: { label: 'Paid', color: 'green' } },
        { id: 'A-1039', customer: 'Linus Pauling', date: '10 Jun', total: '$18.90', status: { label: 'Refunded', color: 'red' } },
      ],
    }}
  />
)

const products = [
  { id: 'p1', title: 'Day ticket', description: 'One park day.', image: { src: sun }, price: { amount: 27 }, badge: undefined },
  { id: 'p2', title: 'Family card', description: '3 or 4 people.', image: { src: plum }, price: { amount: 27, compareAt: 30 } },
  { id: 'p3', title: 'Annual pass', description: 'Unlimited visits for a year.', image: { src: sea }, price: { amount: 120 } },
  { id: 'p4', title: 'Fast track', description: 'Skip the queue.', image: { src: hero }, price: { amount: 15 } },
]
export const ProductListDemo = () => {
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('name')
  const [sel, setSel] = useState<Record<string, string[]>>({})
  const [page, setPage] = useState(1)
  const shown = products
    .filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))
    .filter((p) => !(sel.price ?? []).length || (sel.price ?? []).includes(p.price.amount < 30 ? 'low' : 'high'))
    .sort((a, b) => (sort === 'price' ? a.price.amount - b.price.amount : a.title.localeCompare(b.title)))
  return (
    <ProductList
      title="Tickets" description="Everything you can buy for a day at the park." products={shown} query={q} onQueryChange={setQ}
      sorts={[{ value: 'name', label: 'Name' }, { value: 'price', label: 'Price, low to high' }]} sort={sort} onSortChange={setSort}
      filters={[{ id: 'price', label: 'Price', options: [{ value: 'low', label: 'Under 30', count: 3 }, { value: 'high', label: '30 and more', count: 1 }] }]}
      selected={sel} onSelectedChange={setSel} page={page} pageCount={3} onPageChange={setPage}
    />
  )
}

export const ProductDetailDemo = () => {
  const [v, setV] = useState('family')
  const [n, setN] = useState(1)
  return (
    <ProductDetail
      breadcrumb={[{ label: 'Tickets', href: '#' }, { label: 'Day ticket' }]}
      title="Day ticket" meta="Valid any weekday" description="Enter the park for one day. Free for children under 4."
      images={[{ src: sun, alt: 'Sunny day' }, { src: plum, alt: 'Evening' }, { src: sea, alt: 'Water rides' }, { src: hero, alt: 'Night show' }]}
      price={{ amount: 27, compareAt: 30 }} quantity={n} onQuantityChange={setN}
      details={[{ id: 'incl', title: 'What is included', content: 'Entry to all rides and shows.' }, { id: 'rules', title: 'Rules', content: 'Tickets cannot be refunded after the visit date.' }]}
    >
      <VariantPicker label="Ticket type" value={v} onValueChange={setV} options={[{ value: 'day', label: 'Adult', price: { amount: 27 } }, { value: 'family', label: 'Child', price: { amount: 19 } }]} />
    </ProductDetail>
  )
}

const cartStart: CartLine[] = [
  { id: 'a', title: 'Day ticket', description: 'Adult, Sat 15 Aug', image: { src: sun }, unitPrice: 27, quantity: 2 },
  { id: 'b', title: 'Fast track', description: 'Any day', image: { src: hero }, unitPrice: 15, quantity: 1 },
]
export const CartPageDemo = () => {
  const [lines, setLines] = useState(cartStart)
  const [code, setCode] = useState('')
  return (
    <CartPage
      lines={lines} onQuantityChange={(id, q) => setLines(lines.map((l) => (l.id === id ? { ...l, quantity: q } : l)))} onRemove={(id) => setLines(lines.filter((l) => l.id !== id))}
      coupon={<CouponForm value={code} onValueChange={setCode} onApply={() => {}} />}
      empty={{ onAction: () => setLines(cartStart) }}
    />
  )
}

export const CheckoutPageDemo = () => {
  const [step, setStep] = useState(0)
  return (
    <CheckoutPage
      steps={[{ label: 'Details' }, { label: 'Payment' }]} current={step} formId="checkout-form"
      actionLabel={step === 0 ? 'Continue' : 'Pay'} onBack={step > 0 ? () => setStep(0) : undefined}
      summary={{ lines: [{ id: 'a', label: 'Day ticket', detail: '2 adults', amount: 54 }, { id: 'b', label: 'Fast track', detail: '1 piece', amount: 15 }], discounts: [{ id: 'd', label: 'Coupon', amount: 5 }], currency: 'EUR' }}
    >
      <form id="checkout-form" noValidate onSubmit={(e) => { e.preventDefault(); setStep(Math.min(1, step + 1)) }}>
        {step === 0
          ? <ContactForm title="Contact details" description="We send the tickets to this address." />
          : <PaymentForm methods={[{ id: 'card', label: 'Credit card' }, { id: 'alt', label: 'Other', kind: 'redirect', notice: 'You will be redirected.' }]} consents={[{ id: 'rules', label: 'I agree to the rules', required: true }]} />}
      </form>
    </CheckoutPage>
  )
}

export const OrderSuccessPageDemo = () => (
  <OrderSuccessPage
    title="Payment received" description="Your tickets are in your account." reference="TL-208841"
    lines={[{ id: 'a', label: 'Day ticket', detail: '2 adults', amount: 54 }, { id: 'b', label: 'Fast track', detail: '1 piece', amount: 15 }]}
    details={[{ label: 'Email', value: 'ada@example.com' }, { label: 'Paid with', value: 'Card ending 4242' }]}
  >
    <Button>View tickets</Button><Button variant="outline"><HomeIcon />Back to home</Button>
  </OrderSuccessPage>
)

export const OrdersPageDemo = () => (
  <OrdersPage
    groups={[{ value: 'all', label: 'All' }, { value: 'upcoming', label: 'Upcoming' }, { value: 'past', label: 'Past' }]} onOpen={() => {}}
    orders={[
      { id: 'o1', group: 'upcoming', reference: 'TL-208841', date: '15 Aug 2026', summary: '2 adults, 1 child', status: { label: 'Paid', color: 'green' }, total: 81 },
      { id: 'o2', group: 'upcoming', reference: 'TL-208102', date: '2 Sep 2026', summary: '1 annual pass', status: { label: 'Pending', color: 'amber' }, total: 120 },
      { id: 'o3', group: 'past', reference: 'TL-197330', date: '3 Jun 2026', summary: '4 adults', status: { label: 'Used', color: 'neutral' }, total: 108 },
    ]}
  />
)

export const AccountSettingsDemo = () => {
  const [prefs, setPrefs] = useState([{ id: 'news', label: 'Newsletter', description: 'Offers and news, once a month.', checked: true }, { id: 'order', label: 'Order updates', description: 'Tickets and receipts.', checked: true }])
  return (
    <AccountSettings
      values={{ name: 'Ada Lovelace', email: 'ada@example.com', phone: '+44 20 7946 0000' }} onSave={() => {}}
      preferences={prefs} onPreferenceChange={(id, c) => setPrefs(prefs.map((p) => (p.id === id ? { ...p, checked: c } : p)))}
      danger={{ title: 'Delete account', description: 'This removes your orders and tickets for good.', actionLabel: 'Delete account', onAction: () => {} }}
    />
  )
}

export const PricingPlansDemo = () => (
  <PricingPlans
    title="Pick a plan" description="Switch the period to see the price change." currency="USD" locale="en-US"
    periods={[{ id: 'month', label: 'Monthly' }, { id: 'year', label: 'Yearly' }]}
    plans={[
      { id: 'free', name: 'Free', description: 'For trying it out.', prices: { month: 0, year: 0 }, features: [{ label: '1 project' }, { label: 'Community help' }, { label: 'Priority support', included: false }], actionLabel: 'Start' },
      { id: 'pro', name: 'Pro', description: 'For small teams.', prices: { month: 12, year: 120 }, highlighted: true, badge: 'Popular', features: [{ label: 'Unlimited projects' }, { label: 'Email support' }, { label: 'Priority support', included: false }] },
      { id: 'team', name: 'Team', description: 'For bigger teams.', prices: { month: 29, year: 290 }, features: [{ label: 'Unlimited projects' }, { label: 'Email support' }, { label: 'Priority support' }] },
    ]}
  />
)

export const BillingPageDemo = () => (
  <BillingPage
    plan={{ name: 'Team', price: '$49', period: 'month', renews: 'Renews on 1 January 2027' }} onChangePlan={() => {}} onCancel={() => {}}
    usage={[{ label: 'Seats', value: 8, max: 10, valueText: '8 of 10' }, { label: 'Storage', value: 3.2, max: 10, valueText: '3.2 GB of 10 GB' }]}
    paymentMethod={{ summary: 'Visa ending 4242', expires: '08/2028' }} onUpdatePayment={() => {}}
    invoices={[{ id: '1', date: '1 Dec 2026', amount: '$49.00', status: 'Paid', statusColor: 'green', onDownload: () => {} }, { id: '2', date: '1 Nov 2026', amount: '$49.00', status: 'Paid', statusColor: 'green', onDownload: () => {} }, { id: '3', date: '1 Oct 2026', amount: '$49.00', status: 'Refunded', statusColor: 'neutral', onDownload: () => {} }]}
  />
)

export const TeamMembersDemo = () => {
  const [members, setMembers] = useState([
    { id: 'a', name: 'Ada Lovelace', email: 'ada@example.com', role: 'owner' },
    { id: 'g', name: 'Grace Hopper', email: 'grace@example.com', role: 'admin' },
    { id: 'k', name: 'Katherine Johnson', email: 'katherine@example.com', role: 'member' },
    { id: 'm', name: 'Margaret Hamilton', email: 'margaret@example.com', role: 'member', status: 'Invited' },
  ])
  return (
    <TeamMembers
      description="People who can open this workspace." members={members} onInvite={() => {}}
      roles={[{ value: 'owner', label: 'Owner' }, { value: 'admin', label: 'Admin' }, { value: 'member', label: 'Member' }]}
      onRoleChange={(id, role) => setMembers(members.map((m) => (m.id === id ? { ...m, role } : m)))}
      onRemove={(id) => setMembers(members.filter((m) => m.id !== id))}
    />
  )
}

export const NotificationSettingsDemo = () => {
  const [on, setOn] = useState(['orders:email', 'orders:push', 'news:email'])
  return (
    <NotificationSettings
      description="Choose how we reach you." channels={[{ id: 'email', label: 'Email' }, { id: 'push', label: 'Push' }, { id: 'sms', label: 'Text' }]}
      topics={[{ id: 'orders', label: 'Orders', description: 'Tickets and receipts.' }, { id: 'news', label: 'News', description: 'Offers, once a month.' }, { id: 'security', label: 'Security', description: 'Sign ins from a new device.' }]}
      enabled={on} onChange={(t, c, v) => setOn(v ? [...on, `${t}:${c}`] : on.filter((k) => k !== `${t}:${c}`))}
    />
  )
}

export const IntegrationsPageDemo = () => {
  const [connected, setConnected] = useState(['github'])
  return (
    <IntegrationsPage
      categories={[{ value: 'dev', label: 'Developer' }, { value: 'chat', label: 'Chat' }, { value: 'design', label: 'Design' }]}
      integrations={[
        { id: 'github', name: 'GitHub', description: 'Link commits and pull requests to your work.', icon: <GithubIcon />, category: 'dev', connected: connected.includes('github') },
        { id: 'slack', name: 'Slack', description: 'Send updates to a channel.', icon: <SlackIcon />, category: 'chat', connected: connected.includes('slack') },
        { id: 'figma', name: 'Figma', description: 'Show designs next to the tasks.', icon: <FigmaIcon />, category: 'design', connected: connected.includes('figma') },
        { id: 'chrome', name: 'Browser extension', description: 'Save pages from the web.', icon: <ChromeIcon />, category: 'dev', connected: connected.includes('chrome') },
      ]}
      onConnect={(id) => setConnected([...connected, id])} onDisconnect={(id) => setConnected(connected.filter((c) => c !== id))}
    />
  )
}
