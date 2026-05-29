import { type ReactNode } from 'react'
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
  FieldContent,
} from '@/components/ui/field'

interface AppFieldProps {
  label?: ReactNode
  labelHtmlFor?: string
  description?: ReactNode
  error?: string | { message: string }[]
  orientation?: 'vertical' | 'horizontal'
  className?: string
  children?: ReactNode
}

function AppField({
  label,
  labelHtmlFor,
  description,
  error,
  orientation = 'vertical',
  className,
  children,
}: AppFieldProps) {
  const errors = typeof error === 'string' ? [{ message: error }] : error

  return (
    <Field orientation={orientation} className={className}>
      {label && <FieldLabel htmlFor={labelHtmlFor}>{label}</FieldLabel>}
      <FieldContent>
        {children}
        {description && <FieldDescription>{description}</FieldDescription>}
        {errors?.length && <FieldError errors={errors} />}
      </FieldContent>
    </Field>
  )
}

export { AppField }
