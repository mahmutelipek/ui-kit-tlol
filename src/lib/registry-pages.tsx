import { Suspense, lazy } from 'react'
import type { ReactNode } from 'react'
import type { Item } from '@/lib/registry'

// The page blocks. Each one is a whole page that you drop in a route. The demos and the source are loaded when a page is opened.
const sources = import.meta.glob('/src/components/blocks/pages/*.tsx', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
const demo = (name: string) => {
  const Lazy = lazy(() => import('@/lib/page-demos').then((m) => ({ default: (m as unknown as Record<string, () => ReactNode>)[name] })))
  return () => <Suspense fallback={<div className="p-6 text-sm text-muted-foreground" role="status">Loading</div>}><Lazy /></Suspense>
}
const page = (id: string, title: string, description: string, height: number, comp: string, example: string, demoName: string): Item => ({
  id, title, description, file: id, deps: '', examples: [],
  usage: `import { ${comp} } from "@/components/blocks/pages/${id}"\n\n${example}`,
  page: { height, Demo: demo(demoName), source: sources[`/src/components/blocks/pages/${id}.tsx`] },
})

export const PAGE_IDS = new Set(['login-page', 'signup-page', 'login-split', 'signup-split', 'otp-verify', 'forgot-password', 'app-shell', 'dashboard', 'product-list', 'product-detail', 'cart-page', 'checkout-page', 'order-success-page', 'orders-page', 'account-settings', 'pricing-plans', 'billing-page', 'team-members', 'notification-settings', 'integrations-page'])

export const pageItems: Item[] = [
  page("login-page", "Login Page", "A sign in page: your logo and one card, centered on a muted background.", 560, "LoginPage", "<LoginPage logo={<Logo />} legal={<Terms />} form={{ onSubmit, error, providers }} />", "LoginPageDemo"),
  page("signup-page", "Signup Page", "A sign up page: your logo and one card, centered on a muted background.", 700, "SignupPage", "<SignupPage logo={<Logo />} legal={<Terms />} form={{ onSubmit }} />", "SignupPageDemo"),
  page("login-split", "Login Split", "Sign in on the left and a picture on the right. The picture appears when the page is wide enough.", 620, "LoginSplit", "<LoginSplit logo={<Logo />} image={{ src: \"/hero.jpg\" }} form={{ onSubmit }} />", "LoginSplitDemo"),
  page("signup-split", "Signup Split", "Sign up on the right and a picture on the left. The picture appears when the page is wide enough.", 700, "SignupSplit", "<SignupSplit logo={<Logo />} image={{ src: \"/hero.jpg\" }} form={{ onSubmit }} />", "SignupSplitDemo"),
  page("otp-verify", "OTP Verify", "Enter the code that was sent to the person. The resend button waits a few seconds and says how many.", 460, "OtpVerify", "<OtpVerify sentTo=\"ada@example.com\" onVerify={(code) => check(code)} onResend={send} error={error} />", "OtpVerifyDemo"),
  page("forgot-password", "Forgot Password", "Ask for the email address and send a link to reset the password. Shows a message once it is sent.", 460, "ForgotPassword", "<ForgotPassword sent={sent} onSubmit={(email) => send(email)} />", "ForgotPasswordDemo"),
  page("app-shell", "App Shell", "A sidebar that folds to icons, a header with a breadcrumb and a place for the page.", 460, "AppShell", "<AppShell brand={<Logo />} groups={groups} user={user} breadcrumb={[{ label: \"Home\" }]}>\n  <YourPage />\n</AppShell>", "AppShellDemo"),
  page("dashboard", "Dashboard", "An app shell with four numbers, a chart and a table of the latest orders.", 720, "Dashboard", "<Dashboard brand={<Logo />} groups={groups} stats={stats} chart={chart} orders={orders} />", "DashboardDemo"),
  page("product-list", "Product List", "A product grid with a search field, a sort control, filters and paging.", 720, "ProductList", "<ProductList title=\"Tickets\" products={products} filters={filters} selected={selected} onSelectedChange={setSelected} />", "ProductListDemo"),
  page("product-detail", "Product Detail", "A product page: a gallery on one side, the price, variants, quantity and button on the other.", 720, "ProductDetail", "<ProductDetail title=\"Day ticket\" images={images} price={{ amount: 27 }} onAction={add}>\n  <VariantPicker ... />\n</ProductDetail>", "ProductDetailDemo"),
  page("cart-page", "Cart Page", "The cart: lines on one side, the summary with the checkout button on the other. With no lines it shows an empty state.", 480, "CartPage", "<CartPage lines={lines} onQuantityChange={setQuantity} onRemove={remove} onCheckout={go} coupon={<CouponForm ... />} />", "CartPageDemo"),
  page("checkout-page", "Checkout Page", "The steps and the form of the open step, with the order summary beside it. On narrow widths a bar with the total stays at the bottom.", 680, "CheckoutPage", "<CheckoutPage steps={steps} current={step} formId=\"checkout\" summary={summary} actionLabel=\"Continue\">\n  <form id=\"checkout\" onSubmit={next}>...</form>\n</CheckoutPage>", "CheckoutPageDemo"),
  page("order-success-page", "Order Success Page", "The page after payment: a confirmation, the order number and a receipt.", 720, "OrderSuccessPage", "<OrderSuccessPage reference=\"TL-208841\" lines={lines} details={details}>\n  <Button>View tickets</Button>\n</OrderSuccessPage>", "OrderSuccessPageDemo"),
  page("orders-page", "Orders Page", "The list of a person's orders, with tabs to filter them and an empty state.", 560, "OrdersPage", "<OrdersPage orders={orders} groups={groups} onOpen={(id) => open(id)} />", "OrdersPageDemo"),
  page("account-settings", "Account Settings", "Profile fields with a save button, switches for notifications and a danger area.", 760, "AccountSettings", "<AccountSettings values={user} onSave={save} preferences={prefs} onPreferenceChange={setPref} danger={danger} />", "AccountSettingsDemo"),
  page("pricing-plans", "Pricing Plans", "Plans side by side with a switch for the billing period. The plans stack on narrow widths.", 520, "PricingPlans", "<PricingPlans periods={periods} plans={plans} onSelect={(plan, period) => choose(plan, period)} />", "PricingPlansDemo"),
  page("billing-page", "Billing Page", "The plan, the usage meters, the card on file and a table of invoices.", 800, "BillingPage", "<BillingPage plan={plan} usage={usage} paymentMethod={card} invoices={invoices} onChangePlan={change} />", "BillingPageDemo"),
  page("team-members", "Team Members", "The people of a team with a search field, a role for each person and a remove button.", 560, "TeamMembers", "<TeamMembers members={members} roles={roles} onRoleChange={setRole} onRemove={remove} onInvite={invite} />", "TeamMembersDemo"),
  page("notification-settings", "Notification Settings", "A grid of switches: a row for each topic and a column for each channel.", 460, "NotificationSettings", "<NotificationSettings channels={channels} topics={topics} enabled={enabled} onChange={set} />", "NotificationSettingsDemo"),
  page("integrations-page", "Integrations Page", "The services that can be connected, with a search field, category tags and a card for each.", 620, "IntegrationsPage", "<IntegrationsPage integrations={items} categories={categories} onConnect={connect} onDisconnect={disconnect} />", "IntegrationsPageDemo"),
]
