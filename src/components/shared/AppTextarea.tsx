import { type ComponentProps } from 'react'
import { Textarea } from '@/components/ui/textarea'

function AppTextarea(props: ComponentProps<typeof Textarea>) {
  return <Textarea {...props} />
}

export { AppTextarea }
