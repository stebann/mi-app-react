import { type ComponentProps } from 'react'
import { Checkbox } from '@/components/ui/checkbox'

function AppCheckbox(props: ComponentProps<typeof Checkbox>) {
  return <Checkbox {...props} />
}

export { AppCheckbox }
