import { AppCheckbox } from '@/components/shared/AppCheckbox'
import { AppInput } from '@/components/shared/AppInput'
import { AppField } from '@/components/shared/AppField'

function AppFieldShowcase() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Basic Field
        </p>
        <AppField label="Nombre" description="Ingresa tu nombre completo.">
          <AppInput placeholder="Tu nombre" />
        </AppField>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          With Error
        </p>
        <AppField
          label="Email"
          description="Usa tu correo electrónico."
          error="Email inválido"
        >
          <AppInput placeholder="correo@ejemplo.com" defaultValue="malo" />
        </AppField>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Horizontal
        </p>
        <AppField label="Checkbox horizontal" orientation="horizontal">
          <AppCheckbox defaultChecked />
        </AppField>
      </div>
    </div>
  )
}

export { AppFieldShowcase }
