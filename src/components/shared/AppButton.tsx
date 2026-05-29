import { type ComponentProps } from 'react'
import { Button } from '@/components/ui/button'

function AppButton(props: ComponentProps<typeof Button>) {
  return <Button {...props} />
}

export { AppButton }
