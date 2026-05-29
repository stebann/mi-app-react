import { AppField } from '@/components/shared/AppField'
import { AppTextarea } from '@/components/shared/AppTextarea'

function AppTextareaShowcase() {
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Basic
        </p>
        <AppTextarea placeholder="Escribe algo..." />
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Disabled
        </p>
        <AppTextarea placeholder="Deshabilitado" disabled />
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          With Field
        </p>
        <AppField label="Descripción" description="Cuéntanos sobre ti.">
          <AppTextarea placeholder="Tu descripción..." />
        </AppField>
      </div>
    </div>
  )
}

export { AppTextareaShowcase }
