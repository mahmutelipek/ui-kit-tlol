import * as React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { FieldError } from "@/components/ui/field"
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/components/ui/input-otp"

type OtpVerifyProps = Omit<React.ComponentProps<"div">, "title" | "onSubmit"> & {
  title?: React.ReactNode
  /** Where the code was sent, for example the email address. */
  sentTo?: string
  /** The description. `{to}` is replaced by `sentTo`. */
  description?: string
  length?: number
  /** Called with the code when all digits are entered and the button is pressed (or the last digit is typed). */
  onVerify: (code: string) => void
  onResend?: () => void
  /** Seconds before the resend button works again. */
  resendSeconds?: number
  error?: string
  loading?: boolean
  verifyLabel?: string
  resendLabel?: string
  /** `{s}` is replaced by the seconds left. */
  waitLabel?: string
  codeLabel?: string
}

/** Enter the code that was sent to the person. The resend button waits a few seconds, and says how many. */
function OtpVerify({
  className, title = "Enter the code", sentTo, description = "We sent a 6 digit code to {to}.", length = 6, onVerify, onResend, resendSeconds = 30,
  error, loading, verifyLabel = "Verify", resendLabel = "Send a new code", waitLabel = "Send a new code in {s} s", codeLabel = "One time code", ...props
}: OtpVerifyProps) {
  const [code, setCode] = React.useState("")
  const [left, setLeft] = React.useState(resendSeconds)
  React.useEffect(() => {
    if (left <= 0) return
    const t = window.setTimeout(() => setLeft((s) => s - 1), 1000)
    return () => window.clearTimeout(t)
  }, [left])
  const half = Math.ceil(length / 2)
  const slot = (i: number) => <InputOTPSlot key={i} index={i} aria-invalid={!!error || undefined} />
  return (
    <div data-slot="otp-verify" className={cn("@container flex min-h-full w-full items-center justify-center bg-muted p-6", className)} {...props}>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-xl">{title}</CardTitle>
          <CardDescription>{description.replace("{to}", sentTo ?? "")}</CardDescription>
        </CardHeader>
        <form noValidate onSubmit={(e) => { e.preventDefault(); if (code.length === length) onVerify(code) }}>
          <CardContent className="flex flex-col items-center gap-4">
            <InputOTP maxLength={length} value={code} onChange={setCode} aria-label={codeLabel} onComplete={onVerify}>
              <InputOTPGroup>{Array.from({ length: half }, (_, i) => slot(i))}</InputOTPGroup>
              <InputOTPSeparator />
              <InputOTPGroup>{Array.from({ length: length - half }, (_, i) => slot(half + i))}</InputOTPGroup>
            </InputOTP>
            {error && <FieldError>{error}</FieldError>}
            <Button type="submit" className="w-full" loading={loading} disabled={code.length < length}>{verifyLabel}</Button>
          </CardContent>
        </form>
        {onResend && (
          <CardFooter className="justify-center">
            <Button type="button" variant="link" size="sm" disabled={left > 0} onClick={() => { onResend(); setLeft(resendSeconds) }}>
              {left > 0 ? waitLabel.replace("{s}", String(left)) : resendLabel}
            </Button>
          </CardFooter>
        )}
      </Card>
    </div>
  )
}

export { OtpVerify }
