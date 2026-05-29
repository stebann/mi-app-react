import { type ReactNode } from 'react'
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldContent,
} from '@/components/ui/field'

interface AppFieldProps {
  label?: string
  description?: string
  error?: string | { message: string }[]
  orientation?: 'vertical' | 'horizontal'
  className?: string
  children?: ReactNode
}

function AppField({
  label,
  description,
  error,
  orientation = 'vertical',
  className,
  children,
}: AppFieldProps) {
  const errors = typeof error === 'string' ? [{ message: error }] : error

  return (
    <Field orientation={orientation} className={className}>
      {label && <FieldLabel>{label}</FieldLabel>}
      <FieldContent>
        {children}
        {description && <FieldDescription>{description}</FieldDescription>}
        {errors?.length && <FieldError errors={errors} />}
      </FieldContent>
    </Field>
  )
}

export { AppField }
