import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export const group = 'Forms and input'
export const title = 'Sign in / Sign up (tabs)'

export default function Auth() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button>Sign in</Button></DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Welcome</DialogTitle>
          <DialogDescription>Sign in to see your tickets and orders.</DialogDescription>
        </DialogHeader>
        <Tabs defaultValue="in">
          <TabsList className="w-full"><TabsTrigger value="in">Sign in</TabsTrigger><TabsTrigger value="up">Sign up</TabsTrigger></TabsList>
          <TabsContent value="in" className="mt-4">
            <FieldGroup>
              <Field><FieldLabel htmlFor="a-mail">Email</FieldLabel><Input id="a-mail" type="email" /></Field>
              <Field><FieldLabel htmlFor="a-pass">Password</FieldLabel><Input id="a-pass" type="password" /></Field>
              <Button>Sign in</Button>
            </FieldGroup>
          </TabsContent>
          <TabsContent value="up" className="mt-4">
            <FieldGroup>
              <Field><FieldLabel htmlFor="s-name">Full name</FieldLabel><Input id="s-name" /></Field>
              <Field><FieldLabel htmlFor="s-mail">Email</FieldLabel><Input id="s-mail" type="email" /></Field>
              <Button>Create account</Button>
            </FieldGroup>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
