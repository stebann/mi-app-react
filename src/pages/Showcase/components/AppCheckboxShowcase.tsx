import { AppCheckbox } from '@/components/shared/AppCheckbox'

function AppCheckboxShowcase() {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Unchecked / Checked
        </p>
        <div className="flex items-center gap-4">
          <AppCheckbox />
          <AppCheckbox defaultChecked />
        </div>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          With Label
        </p>
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-2 text-sm">
            <AppCheckbox defaultChecked /> Aceptar términos
          </label>
          <label className="flex items-center gap-2 text-sm">
            <AppCheckbox /> Recibir notificaciones
          </label>
          <label className="flex items-center gap-2 text-sm">
            <AppCheckbox disabled /> Deshabilitado
          </label>
        </div>
      </div>
    </div>
  )
}

export { AppCheckboxShowcase }
