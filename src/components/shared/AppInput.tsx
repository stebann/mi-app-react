import { type ComponentProps } from 'react'
import { Input } from '@/components/ui/input'

function AppInput(props: ComponentProps<typeof Input>) {
  return <Input {...props} />
}

export { AppInput }
