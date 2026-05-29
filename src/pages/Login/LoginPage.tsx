import { AppButton } from '@/components/shared/AppButton'

const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const
const sizes = ['xs', 'sm', 'default', 'lg'] as const

function LoginPage() {
  return (
    <main className="flex flex-col items-center gap-6 p-8">
      <h1 className="text-2xl font-bold">Iniciar Sesión</h1>
      <div className="flex flex-wrap items-center gap-4">
        {variants.map((variant) => (
          <div key={variant} className="flex flex-col items-center gap-2">
            <span className="text-xs text-muted-foreground">{variant}</span>
            <div className="flex flex-wrap items-center gap-2">
              {sizes.map((size) => (
                <AppButton key={size} variant={variant} size={size}>
                  {size === 'xs' ? 'XS' : size === 'sm' ? 'Sm' : size === 'lg' ? 'Lg' : 'Btn'}
                </AppButton>
              ))}
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}

export default LoginPage
