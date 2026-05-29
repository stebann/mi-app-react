import { AppButton } from '@/components/shared/AppButton'

const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const
const sizes = ['xs', 'sm', 'default', 'lg'] as const

function AppButtonShowcase() {
  return (
    <div className="space-y-5">
      {variants.map((variant) => (
        <div key={variant}>
          <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
            {variant}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {sizes.map((size) => (
              <AppButton key={size} variant={variant} size={size}>
                {size === 'xs' ? 'XS' : size === 'sm' ? 'Sm' : size === 'default' ? 'Btn' : 'Lg'}
              </AppButton>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export { AppButtonShowcase }
