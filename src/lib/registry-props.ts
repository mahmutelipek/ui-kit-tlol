export type Prop = { name: string; type: string; default?: string; description: string }

/** `where` names the part the prop goes on, so the description itself stays one fixed (translatable) sentence. */
const aria = (where?: string): Prop => ({ name: where ? `aria-invalid (${where})` : 'aria-invalid', type: 'boolean', description: 'Marks the control as invalid and shows the error style.' })
const disabled = (where?: string): Prop => ({ name: where ? `disabled (${where})` : 'disabled', type: 'boolean', default: 'false', description: 'Stops interaction and dims the control.' })

/** API reference rows, per component page. Only the props this kit adds or that matter most; the rest follow Radix / the HTML element. */
export const componentProps: Record<string, Prop[]> = {
  button: [
    { name: 'variant', type: '"default" | "secondary" | "outline" | "ghost" | "destructive" | "link"', default: '"default"', description: 'Visual style.' },
    { name: 'size', type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"', default: '"default"', description: 'Height and padding. The icon sizes are square.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Shows a spinner, disables the button and sets aria-busy. Ignored with asChild.' },
    { name: 'asChild', type: 'boolean', default: 'false', description: 'Render the child element (for example a link) with the button styles.' },
    disabled(),
  ],
  badge: [
    { name: 'color', type: '"neutral" | "theme" | "purple" | "blue" | "turquoise" | "green" | "lime" | "yellow" | "amber" | "orange" | "red" | "pink" | "gold"', description: 'Color from the badge pool. Takes over from variant when set.' },
    { name: 'appearance', type: '"solid" | "subtle" | "outline"', default: '"subtle"', description: 'Look of a colored badge.' },
    { name: 'variant', type: '"default" | "secondary" | "destructive" | "outline" | "ghost" | "link"', default: '"default"', description: 'shadcn variants, used when color is not set.' },
    { name: 'size', type: '"sm" | "md" | "lg"', default: '"md"', description: 'Height and text size.' },
    { name: 'shape', type: '"pill" | "square"', default: '"pill"', description: 'Corner style.' },
    { name: 'dot', type: 'boolean', default: 'false', description: 'Adds a status dot before the text.' },
    { name: 'onRemove', type: '() => void', description: 'Adds a remove button and calls this when it is pressed.' },
    { name: 'removeLabel', type: 'string', default: '"Remove"', description: 'Accessible name of the remove button.' },
  ],
  alert: [
    { name: 'variant', type: '"default" | "info" | "success" | "warning" | "error" | "destructive"', default: '"default"', description: 'State of the alert. destructive is an alias of error. Error and warning use role="alert", the others role="status".' },
    { name: 'onDismiss', type: '() => void', description: 'Adds a close button and calls this when it is pressed.' },
    { name: 'dismissLabel', type: 'string', default: '"Dismiss"', description: 'Accessible name of the close button.' },
  ],
  input: [aria(), disabled(), { name: 'readOnly', type: 'boolean', default: 'false', description: 'Keeps the value selectable but not editable, with a muted background.' }],
  textarea: [aria(), disabled(), { name: 'readOnly', type: 'boolean', default: 'false', description: 'Keeps the value selectable but not editable, with a muted background.' }],
  select: [
    { name: 'value / defaultValue', type: 'string', description: 'Controlled or initial value.' },
    { name: 'onValueChange', type: '(value: string) => void', description: 'Called when the selection changes.' },
    disabled('Select or SelectItem'),
    aria('SelectTrigger'),
    { name: 'size', type: '"default" | "sm"', default: '"default"', description: 'Height of SelectTrigger.' },
  ],
  'native-select': [
    { name: 'size', type: '"default" | "sm"', default: '"default"', description: 'Height of the select.' },
    aria(),
    disabled(),
  ],
  checkbox: [
    { name: 'checked', type: 'boolean | "indeterminate"', description: 'Controlled state. "indeterminate" shows a dash.' },
    { name: 'onCheckedChange', type: '(checked: boolean | "indeterminate") => void', description: 'Called when the state changes.' },
    aria(),
    disabled(),
  ],
  'radio-group': [
    { name: 'value / defaultValue', type: 'string', description: 'Controlled or initial value.' },
    { name: 'onValueChange', type: '(value: string) => void', description: 'Called when the choice changes.' },
    disabled('RadioGroup or RadioGroupItem'),
    aria('RadioGroupItem'),
  ],
  switch: [
    { name: 'checked / defaultChecked', type: 'boolean', description: 'Controlled or initial state.' },
    { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Called when the switch is toggled.' },
    { name: 'size', type: '"default" | "sm"', default: '"default"', description: 'Track and thumb size.' },
    aria(),
    disabled(),
  ],
  slider: [
    { name: 'value / defaultValue', type: 'number[]', description: 'One number for a single thumb, two for a range.' },
    { name: 'min / max / step', type: 'number', default: '0 / 100 / 1', description: 'Range and step size.' },
    { name: 'aria-label', type: 'string', description: 'Accessible name. With a range, thumbs are named "label 1", "label 2".' },
    aria(),
    disabled(),
  ],
  toggle: [
    { name: 'variant', type: '"default" | "outline"', default: '"default"', description: 'Visual style.' },
    { name: 'size', type: '"default" | "sm" | "lg"', default: '"default"', description: 'Height and padding.' },
    { name: 'pressed / defaultPressed', type: 'boolean', description: 'Controlled or initial state.' },
    disabled(),
  ],
  'toggle-group': [
    { name: 'type', type: '"single" | "multiple"', description: 'Whether one or several items can be on.' },
    { name: 'variant / size', type: 'same as Toggle', description: 'Passed down to every item.' },
    { name: 'spacing', type: 'number', default: '0', description: 'Gap between items. 0 joins them.' },
    disabled('ToggleGroup or ToggleGroupItem'),
  ],
  tabs: [
    { name: 'value / defaultValue', type: 'string', description: 'Controlled or initial tab.' },
    { name: 'onValueChange', type: '(value: string) => void', description: 'Called when the tab changes.' },
    { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Layout and arrow-key direction.' },
    disabled('TabsTrigger'),
  ],
  accordion: [
    { name: 'type', type: '"single" | "multiple"', description: 'Whether one or several items can be open.' },
    { name: 'collapsible', type: 'boolean', default: 'false', description: 'With type="single", allows closing the open item.' },
    { name: 'value / defaultValue', type: 'string | string[]', description: 'Open item(s).' },
    disabled('AccordionTrigger'),
  ],
  dialog: [
    { name: 'open / defaultOpen', type: 'boolean', description: 'Controlled or initial state.' },
    { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when it opens or closes.' },
    { name: 'showCloseButton', type: 'boolean', default: 'true', description: 'Shows the X button in DialogContent.' },
  ],
  sheet: [
    { name: 'side', type: '"top" | "right" | "bottom" | "left"', default: '"right"', description: 'Edge the sheet slides in from (set on SheetContent).' },
    { name: 'open / onOpenChange', type: 'boolean / (open: boolean) => void', description: 'Controlled state.' },
  ],
  tooltip: [
    { name: 'delayDuration', type: 'number', default: '0', description: 'Milliseconds before it opens (set on TooltipProvider).' },
    { name: 'side / sideOffset', type: '"top" | "right" | "bottom" | "left" / number', default: '"top" / 0', description: 'Position (set on TooltipContent).' },
  ],
  popover: [
    { name: 'open / onOpenChange', type: 'boolean / (open: boolean) => void', description: 'Controlled state.' },
    { name: 'align / sideOffset', type: '"start" | "center" | "end" / number', default: '"center" / 4', description: 'Position (set on PopoverContent).' },
  ],
  progress: [
    { name: 'value', type: 'number | null', description: '0 to 100. Leave empty for an indeterminate bar.' },
    { name: 'aria-label', type: 'string', description: 'Accessible name. Required, there is no visible label.' },
  ],
  avatar: [
    { name: 'AvatarImage src', type: 'string', description: 'Photo. When it fails to load, AvatarFallback shows.' },
    { name: 'AvatarFallback', type: 'ReactNode', description: 'Initials or an icon.' },
  ],
  calendar: [
    { name: 'mode', type: '"single" | "multiple" | "range"', description: 'Selection type.' },
    { name: 'selected / onSelect', type: 'Date | Date[] | DateRange', description: 'Controlled selection.' },
    { name: 'disabled', type: 'Matcher | Matcher[]', description: 'Days that cannot be chosen, for example { dayOfWeek: [0, 6] } or { before: new Date() }.' },
  ],
  'input-otp': [
    { name: 'maxLength', type: 'number', description: 'Number of characters.' },
    { name: 'value / onChange', type: 'string / (value: string) => void', description: 'Controlled value.' },
    { name: 'aria-label', type: 'string', description: 'Accessible name of the code field. Required.' },
    aria(),
    disabled(),
  ],
  table: [
    { name: 'data-state="selected"', type: 'attribute on TableRow', description: 'Highlights a selected row.' },
    { name: 'tabIndex', type: 'number', default: '0 (on the scroll container)', description: 'Lets keyboard users scroll a wide table.' },
  ],
}

const open: Prop[] = [
  { name: 'open / defaultOpen', type: 'boolean', description: 'Controlled or initial state.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called when it opens or closes.' },
]
const destructiveItem = (what: string): Prop[] => [
  { name: 'variant', type: '"default" | "destructive"', default: '"default"', description: 'Style of the item. destructive is for delete-type actions.' },
  { name: 'inset', type: 'boolean', default: 'false', description: 'Indents the item so it lines up with items that have an icon.' },
  disabled(what),
]

Object.assign(componentProps, {
  'alert-dialog': [
    ...open,
    { name: 'size', type: '"default" | "sm"', default: '"default"', description: 'Width of AlertDialogContent.' },
    { name: 'variant', type: 'Button variants', default: '"default" (Action) / "outline" (Cancel)', description: 'Button style of AlertDialogAction and AlertDialogCancel.' },
  ],
  'aspect-ratio': [{ name: 'ratio', type: 'number', default: '1', description: 'Width divided by height, for example 16 / 9.' }],
  'button-group': [
    { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Direction of the group.' },
    { name: 'orientation (ButtonGroupSeparator)', type: '"horizontal" | "vertical"', default: '"vertical"', description: 'Direction of the divider between buttons.' },
  ],
  carousel: [
    { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Scroll direction.' },
    { name: 'opts', type: 'EmblaOptionsType', description: 'Embla options, for example { loop: true, align: "start" }.' },
    { name: 'plugins', type: 'EmblaPluginType[]', description: 'Embla plugins such as autoplay.' },
    { name: 'setApi', type: '(api: CarouselApi) => void', description: 'Gives you the Embla API to read or control the slide.' },
  ],
  chart: [
    { name: 'config', type: 'ChartConfig', description: 'Label, icon and color for each data key. Colors use CSS variables such as var(--chart-1).' },
    { name: 'indicator (ChartTooltipContent)', type: '"dot" | "line" | "dashed"', default: '"dot"', description: 'Marker shown next to each tooltip value.' },
    { name: 'hideLabel / hideIndicator', type: 'boolean', default: 'false', description: 'Hides the tooltip heading or the marker.' },
    { name: 'nameKey / labelKey', type: 'string', description: 'Data keys used for the item name and the tooltip heading.' },
  ],
  collapsible: [...open, disabled()],
  command: [
    { name: 'value / onValueChange', type: 'string / (value: string) => void', description: 'Controlled highlighted item.' },
    { name: 'shouldFilter', type: 'boolean', default: 'true', description: 'Set to false when you filter the list yourself.' },
    { name: 'title / description (CommandDialog)', type: 'string', default: '"Command Palette" / "Search for a command to run..."', description: 'Screen reader title and description of the dialog.' },
    { name: 'showCloseButton (CommandDialog)', type: 'boolean', default: 'true', description: 'Shows the X button.' },
    disabled('CommandItem'),
  ],
  'context-menu': destructiveItem('ContextMenuItem'),
  'dropdown-menu': destructiveItem('DropdownMenuItem'),
  menubar: destructiveItem('MenubarItem'),
  drawer: [
    ...open,
    { name: 'direction', type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: 'Edge the drawer slides in from (set on Drawer).' },
  ],
  empty: [{ name: 'variant (EmptyMedia)', type: '"default" | "icon"', default: '"default"', description: 'icon puts the icon in a rounded tile.' }],
  field: [
    { name: 'orientation', type: '"vertical" | "horizontal" | "responsive"', default: '"vertical"', description: 'Label and control layout. responsive switches to horizontal on wide containers.' },
    { name: 'data-invalid', type: 'attribute on Field', description: 'Colors the label and description for the error state. Pair it with aria-invalid on the control.' },
    { name: 'variant (FieldLegend)', type: '"legend" | "label"', default: '"legend"', description: 'Heading size of a field set.' },
  ],
  'hover-card': [
    ...open,
    { name: 'openDelay / closeDelay', type: 'number', default: '700 / 300', description: 'Milliseconds before the card opens or closes (set on HoverCard).' },
    { name: 'align / sideOffset', type: '"start" | "center" | "end" / number', default: '"center" / 4', description: 'Position (set on HoverCardContent).' },
  ],
  'input-group': [
    { name: 'align (InputGroupAddon)', type: '"inline-start" | "inline-end" | "block-start" | "block-end"', default: '"inline-start"', description: 'Where the addon sits. block-* put it above or below the input.' },
    { name: 'data-disabled', type: 'attribute on InputGroup', description: 'Dims the whole group. Also set disabled on the input.' },
    aria(),
  ],
  item: [
    { name: 'variant', type: '"default" | "outline" | "muted"', default: '"default"', description: 'Border and background.' },
    { name: 'size', type: '"default" | "sm"', default: '"default"', description: 'Padding.' },
    { name: 'variant (ItemMedia)', type: '"default" | "icon" | "image"', default: '"default"', description: 'icon draws a tile, image a rounded thumbnail.' },
    { name: 'asChild', type: 'boolean', default: 'false', description: 'Render the child (for example a link) as the item.' },
  ],
  'navigation-menu': [
    { name: 'viewport', type: 'boolean', default: 'true', description: 'Shows content in a shared viewport. false lets each item position its own content.' },
    { name: 'value / onValueChange', type: 'string / (value: string) => void', description: 'Controlled open item.' },
  ],
  pagination: [
    { name: 'isActive (PaginationLink)', type: 'boolean', description: 'Marks the current page and sets aria-current="page".' },
    { name: 'size (PaginationLink)', type: 'Button sizes', default: '"icon"', description: 'Size of the page button.' },
  ],
  resizable: [
    { name: 'orientation (ResizablePanelGroup)', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Direction the panels are laid out.' },
    { name: 'defaultSize / minSize / maxSize (ResizablePanel)', type: 'number | string', description: 'Panel size, as a percentage or a pixel string.' },
    { name: 'withHandle (ResizableHandle)', type: 'boolean', default: 'false', description: 'Shows a grip on the divider.' },
  ],
  'scroll-area': [
    { name: 'orientation (ScrollBar)', type: '"vertical" | "horizontal"', default: '"vertical"', description: 'Add a horizontal ScrollBar for sideways scrolling.' },
    { name: 'tabIndex', type: 'number', default: '0 (on the viewport)', description: 'Lets keyboard users scroll the area.' },
  ],
  separator: [
    { name: 'orientation', type: '"horizontal" | "vertical"', default: '"horizontal"', description: 'Direction of the line.' },
    { name: 'decorative', type: 'boolean', default: 'true', description: 'When true it is hidden from screen readers.' },
  ],
  sidebar: [
    { name: 'side', type: '"left" | "right"', default: '"left"', description: 'Edge the sidebar sits on.' },
    { name: 'variant', type: '"sidebar" | "floating" | "inset"', default: '"sidebar"', description: 'Look of the panel.' },
    { name: 'collapsible', type: '"offcanvas" | "icon" | "none"', default: '"offcanvas"', description: 'How it collapses: slide away, shrink to icons or never.' },
    { name: 'isActive (SidebarMenuButton)', type: 'boolean', default: 'false', description: 'Highlights the current page.' },
    { name: 'tooltip (SidebarMenuButton)', type: 'string | TooltipContent props', description: 'Label shown when the sidebar is collapsed to icons.' },
    { name: 'size (SidebarMenuButton)', type: '"default" | "sm" | "lg"', default: '"default"', description: 'Height of the button.' },
  ],
  sonner: [
    { name: 'toast(message, options)', type: 'function', description: 'Shows a toast. Also toast.success, toast.warning, toast.error and toast.info.' },
    { name: 'description', type: 'ReactNode', description: 'Second line of the toast.' },
    { name: 'action', type: '{ label: string; onClick: () => void }', description: 'Ghost-style button inside the toast, for example Undo.' },
    { name: 'position (Toaster)', type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"', default: '"bottom-right"', description: 'Where toasts appear.' },
  ],
  spinner: [{ name: 'className', type: 'string', default: '"size-4"', description: 'Set a size-* class to change the size. It animates with animate-spin and has role="status".' }],
  skeleton: [{ name: 'className', type: 'string', description: 'Set the width, height and shape with classes, for example h-4 w-40 or size-12 rounded-full.' }],
  label: [{ name: 'htmlFor', type: 'string', description: 'id of the control the label belongs to.' }],
  kbd: [{ name: 'KbdGroup', type: 'component', description: 'Wraps several Kbd keys that belong to one shortcut.' }],
  breadcrumb: [
    { name: 'asChild (BreadcrumbLink)', type: 'boolean', default: 'false', description: 'Render the child (for example a router link).' },
    { name: 'BreadcrumbPage', type: 'component', description: 'The current page. Renders aria-current="page" and is not a link.' },
  ],
  card: [
    { name: 'CardAction', type: 'component', description: 'Places a button or badge at the top right of the header.' },
    { name: 'className', type: 'string', description: 'The card radius comes from the --card-radius token of the active theme.' },
  ],
})

Object.assign(componentProps, {
  form: [
    { name: 'data-invalid', type: 'attribute on Field', description: 'Turns the label and helper text red.' },
    { name: 'aria-invalid', type: 'boolean on the control', description: 'Puts the error border and ring on the Input, Textarea, Select, Checkbox, Radio or Switch.' },
    { name: 'FieldError', type: 'component', description: 'Error message. Render it only while the field is invalid.' },
    { name: 'FieldGroup', type: 'component', description: 'Stacks several Fields with consistent spacing.' },
  ],
  combobox: [
    { name: 'role="combobox"', type: 'attribute on the trigger', description: 'Set it on the Button that opens the Popover.' },
    { name: 'aria-label', type: 'string', description: 'Accessible name of the trigger. Required: a combobox does not take its name from its text.' },
    { name: 'aria-expanded', type: 'boolean', description: 'Pass the open state of the Popover.' },
    { name: 'onSelect (CommandItem)', type: '(value: string) => void', description: 'Called when an option is chosen.' },
  ],
  'date-picker': [
    { name: 'mode (Calendar)', type: '"single" | "range" | "multiple"', description: 'Selection type of the calendar inside the popover.' },
    { name: 'selected / onSelect (Calendar)', type: 'Date | DateRange', description: 'Controlled date.' },
    { name: 'disabled (Calendar)', type: 'Matcher | Matcher[]', description: 'Days that cannot be chosen.' },
    { name: 'aria-invalid (trigger Button)', type: 'boolean', description: 'Shows the error style on the trigger.' },
  ],
  'data-table': [
    { name: 'data', type: 'TData[]', description: 'Rows. Keep the array stable between renders.' },
    { name: 'columns', type: 'ColumnDef<TData>[]', description: 'Column definitions: accessorKey, header and cell.' },
    { name: 'get*RowModel', type: 'functions', description: 'Turn features on: getSortedRowModel, getFilteredRowModel, getPaginationRowModel.' },
    { name: 'state / on*Change', type: 'sorting, globalFilter, rowSelection', description: 'Control a feature yourself, or leave it out and use the table internal state.' },
  ],
  counter: [
    { name: 'value / defaultValue', type: 'number', description: 'Controlled or initial value.' },
    { name: 'onValueChange', type: '(value: number) => void', description: 'Called with the new value after a press.' },
    { name: 'min / max', type: 'number', default: '0 / 99', description: 'Limits. The button at a limit is disabled.' },
    { name: 'step', type: 'number', default: '1', description: 'How much one press changes the value.' },
    { name: 'size', type: '"sm" | "default"', default: '"default"', description: 'Button size.' },
    disabled(),
    { name: 'decreaseLabel / increaseLabel', type: 'string', default: '"Decrease" / "Increase"', description: 'Accessible names of the two buttons.' },
  ],
  stepper: [
    { name: 'steps', type: '{ label: string; description?: string }[]', description: 'The steps in order.' },
    { name: 'current', type: 'number', description: 'Zero-based index of the active step. Earlier steps show as done.' },
    { name: 'aria-label', type: 'string', description: 'Accessible name of the list.' },
  ],
  'navigation-bar': [
    { name: 'brand', type: 'ReactNode', description: 'Logo or name on the left.' },
    { name: 'links', type: '{ label: string; href: string; current?: boolean }[]', description: 'Page links. The current one gets aria-current="page".' },
    { name: 'actions', type: 'ReactNode', description: 'Buttons on the right.' },
    { name: 'menuLabel / closeLabel', type: 'string', default: '"Menu" / "Close menu"', description: 'Accessible names of the menu button.' },
  ],
  footer: [
    { name: 'brand', type: 'ReactNode', description: 'Logo or name in the first column.' },
    { name: 'description', type: 'string', description: 'Short text under the brand.' },
    { name: 'columns', type: '{ title: string; links: { label: string; href: string }[] }[]', description: 'Link columns. Each is a labelled navigation.' },
    { name: 'social', type: 'ReactNode', description: 'Social buttons under the description.' },
    { name: 'legal', type: 'ReactNode', description: 'Line at the bottom, for rights and terms.' },
  ],
  'bottom-nav': [
    { name: 'items', type: '{ id: string; label: string; icon: ReactNode }[]', description: 'Tabs in order.' },
    { name: 'value', type: 'string', description: 'The id of the current tab. It gets aria-current="page".' },
    { name: 'onValueChange', type: '(id: string) => void', description: 'Called when a tab is pressed.' },
    { name: 'label', type: 'string', default: '"Main"', description: 'Accessible name of the navigation.' },
  ],
  'selection-bar': [
    { name: 'summary', type: 'string', description: 'What is selected, for example "3 tickets, Saturday". Announced when it changes.' },
    { name: 'total / totalLabel', type: 'string', description: 'The amount, and an optional word before it.' },
    { name: 'action', type: 'ReactNode', description: 'The main button.' },
  ],
})

// Blocks. Text props and labels exist so a project can translate every word the blocks show.
const moneyProps: Prop[] = [
  { name: 'currency', type: 'string', default: '"EUR"', description: 'ISO 4217 currency code.' },
  { name: 'locale', type: 'string', description: 'Number format, such as "en-US". Defaults to the browser language.' },
]
const priceProp: Prop = { name: 'price', type: '{ amount: number; compareAt?: number; currency?: string }', description: 'The amount and an optional old price.' }
Object.assign(componentProps, {
  price: [
    { name: 'amount', type: 'number', description: 'The price in the main unit, such as 27 for 27 euros.' },
    { name: 'compareAt', type: 'number', description: 'The price before the discount. It is struck through and the badge shows the percentage.' },
    ...moneyProps,
    { name: 'showDiscount', type: 'boolean', default: 'true', description: 'Shows the discount badge when there is an old price.' },
    { name: 'size', type: '"sm" | "default" | "lg"', default: '"default"', description: 'Text size.' },
    { name: 'wasLabel / offLabel', type: 'string', default: '"Was" / "off"', description: 'Words that only screen readers read, for translation.' },
  ],
  'section-header': [
    { name: 'title', type: 'ReactNode', description: 'The title.' },
    { name: 'description', type: 'ReactNode', description: 'Smaller text under the title.' },
    { name: 'actionLabel / actionHref / onAction', type: 'string / string / () => void', description: 'The action on the right, as a link or a button.' },
    { name: 'as', type: '"h2" | "h3" | "h4"', default: '"h2"', description: 'Heading level.' },
  ],
  'product-card': [
    { name: 'title / description', type: 'ReactNode', description: 'The name of the product and a short text.' },
    { name: 'image', type: '{ src: string; alt?: string }', description: 'The picture, on top or on the left when horizontal.' },
    { name: 'badge / meta', type: 'ReactNode', description: 'A small label over the picture, and a line above the title.' },
    priceProp,
    { name: 'features', type: '{ label: string; included?: boolean }[]', description: 'What the product includes, with a check or a cross.' },
    { name: 'actionLabel / onAction', type: 'string / () => void', default: '"Select"', description: 'The main button.' },
    { name: 'actionDisabled / actionLoading', type: 'boolean', description: 'Disables the button or shows a spinner on it.' },
    { name: 'children', type: 'ReactNode', description: 'Goes between the price and the button. Put a variant picker here.' },
    { name: 'orientation', type: '"vertical" | "horizontal"', default: '"vertical"', description: 'Where the picture goes.' },
    { name: 'includedLabel / notIncludedLabel', type: 'string', default: '"Included" / "Not included"', description: 'Words that only screen readers read, for translation.' },
  ],
  'variant-picker': [
    { name: 'options', type: '{ value: string; label: string; description?: string; price?: {...}; disabled?: boolean }[]', description: 'The variants to choose from.' },
    { name: 'label', type: 'string', description: 'Visible and accessible name of the choice.' },
    { name: 'appearance', type: '"cards" | "chips"', default: '"cards"', description: 'Cards show a description and price. Chips show a short label.' },
    { name: 'value / onValueChange', type: 'string / (value: string) => void', description: 'The chosen variant, and the change handler.' },
  ],
  'cart-item': [
    { name: 'title / description', type: 'ReactNode', description: 'The name of the item and a line under it, such as a date.' },
    { name: 'image', type: '{ src: string; alt?: string }', description: 'A small picture on the left.' },
    priceProp,
    { name: 'quantity / onQuantityChange', type: 'number / (value: number) => void', description: 'With a change handler the quantity is a counter. Without it, a fixed label.' },
    { name: 'onRemove / removeLabel', type: '() => void / string', default: '"Remove"', description: 'Shows the remove button, and its accessible name.' },
  ],
  'coupon-form': [
    { name: 'value / onValueChange', type: 'string / (value: string) => void', description: 'The text in the field, and the change handler.' },
    { name: 'onApply / onRemove', type: '(code: string) => void / () => void', description: 'Called with the trimmed code, and when the applied code is removed.' },
    { name: 'applied', type: 'boolean', default: 'false', description: 'The code is in use: the field is read-only and the button removes it.' },
    { name: 'error', type: 'string', description: 'Error text under the field. It marks the field invalid.' },
    { name: 'loading', type: 'boolean', default: 'false', description: 'Shows a spinner on the apply button.' },
    { name: 'label / placeholder / applyLabel / removeLabel', type: 'string', description: 'Replaces the words in the form, for translation.' },
  ],
  'order-summary': [
    { name: 'lines', type: '{ id: string; label: ReactNode; detail?: ReactNode; amount: number }[]', description: 'What was ordered, with the amount of each.' },
    { name: 'discounts', type: '{ id: string; label: ReactNode; amount: number }[]', description: 'Shown as one line that opens. Amounts are positive and are subtracted.' },
    { name: 'title / discountsLabel / totalLabel', type: 'string', description: 'Replaces the words in the summary, for translation.' },
    ...moneyProps,
    { name: 'children', type: 'ReactNode', description: 'Goes between the lines and the total. Put a coupon form here.' },
    { name: 'footer', type: 'ReactNode', description: 'Goes at the bottom. Put the pay button here.' },
  ],
  'checkout-bar': [
    { name: 'amount / compareAt', type: 'number', description: 'What the person pays, and the price before the discount.' },
    { name: 'label', type: 'string', default: '"Subtotal"', description: 'The small word above the amount.' },
    { name: 'actionLabel / onAction', type: 'string / () => void', description: 'The button.' },
    { name: 'form', type: 'string', description: 'The id of a form. The button submits it.' },
    { name: 'disabled / loading', type: 'boolean', description: 'Disables the button or shows a spinner on it.' },
  ],
  'contact-form': [
    { name: 'title / description', type: 'ReactNode', description: 'A heading and a line of help above the fields.' },
    { name: 'errors', type: 'Partial<Record<"firstName" | "lastName" | "email" | "phone", string>>', description: 'Error text per field. A field with an error is marked invalid.' },
    { name: 'defaultValues', type: 'Partial<Record<field, string>>', description: 'Starting values of the fields.' },
    { name: 'labels', type: 'Partial<Record<field, string>>', description: 'Replaces the field labels, for translation.' },
    { name: 'children', type: 'ReactNode', description: 'More fields below the standard ones.' },
    { name: 'submitLabel', type: 'string', description: 'Shows a submit button. Leave it out when a checkout bar submits the form.' },
  ],
  'guest-form': [
    { name: 'guests', type: '{ id: string; label: string; description?: string }[]', description: 'One card per visitor. The id is the prefix of the field names, such as "a1.firstName".' },
    { name: 'errors', type: 'Record<string, string>', description: 'Error text keyed by guest id and field, such as "a1.firstName".' },
    { name: 'genders', type: '{ value: string; label: string }[]', description: 'The choices of the gender field.' },
    { name: 'labels', type: '{ firstName?, lastName?, birthDate?, gender? }', description: 'Replaces the field labels, for translation.' },
  ],
  'payment-form': [
    { name: 'methods', type: '{ id: string; label: string; kind?: "card" | "redirect"; notice?: ReactNode }[]', description: 'The ways to pay. A redirect method shows its notice instead of the card fields.' },
    { name: 'method / onMethodChange', type: 'string / (id: string) => void', description: 'The chosen method, and the change handler.' },
    { name: 'consents', type: '{ id: string; label: ReactNode; required?: boolean }[]', description: 'Checkboxes under the fields, such as the rules.' },
    { name: 'errors', type: 'Record<string, string>', description: 'Error text keyed by field or consent id.' },
    { name: 'secureNote / labels', type: 'string / { name?, number?, expiry?, cvc?, expiryPlaceholder? }', description: 'Replaces the words in the form, for translation.' },
  ],
  'order-confirmation': [
    { name: 'title / description', type: 'ReactNode', description: 'The message under the check mark.' },
    { name: 'reference / referenceLabel', type: 'string', default: '"Order number"', description: 'The order number in its own box, and the word above it.' },
    { name: 'children', type: 'ReactNode', description: 'Buttons under the message.' },
  ],
  'login-form': [
    { name: 'title / description', type: 'ReactNode', description: 'A heading and a line of help above the fields.' },
    { name: 'error', type: 'string', description: 'One line for the whole form, such as a wrong password.' },
    { name: 'errors', type: '{ email?: string; password?: string }', description: 'Error text per field. A field with an error is marked invalid.' },
    { name: 'submitLabel / loading', type: 'string / boolean', description: 'The button text, and a spinner on it.' },
    { name: 'labels', type: '{ email?: string; password?: string }', description: 'Replaces the field labels, for translation.' },
    { name: 'forgotHref / forgotLabel', type: 'string', description: 'The link next to the password label.' },
    { name: 'providers', type: 'ReactNode', description: 'Sign in with Google or Apple buttons, above the form.' },
    { name: 'footer', type: 'ReactNode', description: 'A line under the card, such as a link to sign up.' },
  ],
  'signup-form': [
    { name: 'title / description', type: 'ReactNode', description: 'A heading and a line of help above the fields.' },
    { name: 'errors', type: 'Partial<Record<"firstName" | "lastName" | "email" | "password" | "terms", string>>', description: 'Error text per field. A field with an error is marked invalid.' },
    { name: 'termsLabel', type: 'ReactNode', description: 'The text of the terms checkbox. Put the links in it.' },
    { name: 'passwordHint', type: 'string', default: '"At least 8 characters"', description: 'The hint under the password field.' },
    { name: 'submitLabel / loading', type: 'string / boolean', description: 'The button text, and a spinner on it.' },
    { name: 'labels', type: 'Partial<Record<"firstName" | "lastName" | "email" | "password", string>>', description: 'Replaces the field labels, for translation.' },
    { name: 'providers / footer', type: 'ReactNode', description: 'Social buttons above the form, and a line under the card.' },
  ],
  'order-card': [
    { name: 'reference / date', type: 'string', description: 'The order number and the date.' },
    { name: 'summary', type: 'ReactNode', description: 'A short line about what was ordered.' },
    { name: 'status', type: '{ label: string; color?: BadgeColor }', description: 'The state of the order, shown as a badge.' },
    { name: 'total', type: 'number', description: 'The amount of the order.' },
    ...moneyProps,
    { name: 'actionLabel / onAction', type: 'string / () => void', default: '"Details"', description: 'The button that opens the order. It is hidden without a handler.' },
  ],
} as Record<string, Prop[]>)
