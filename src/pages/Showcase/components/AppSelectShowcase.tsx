import { AppField } from '@/components/shared/AppField'
import { AppSelect } from '@/components/shared/AppSelect'

const fruits = [
  { value: 'apple', label: 'Manzana' },
  { value: 'banana', label: 'Plátano' },
  { value: 'orange', label: 'Naranja' },
  { value: 'grape', label: 'Uva' },
  { value: 'kiwi', label: 'Kiwi' },
]

const statuses = ['Activo', 'Inactivo', 'Pendiente', 'Cancelado']

function AppSelectShowcase() {
  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Basic
        </p>
        <AppSelect options={fruits} placeholder="Elige una fruta" />
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          String options
        </p>
        <AppSelect options={statuses} placeholder="Estado" />
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          In a Field
        </p>
        <AppField label="País" description="Selecciona tu país de residencia.">
          <AppSelect
            options={[
              { value: 'mx', label: 'México' },
              { value: 'es', label: 'España' },
              { value: 'ar', label: 'Argentina' },
              { value: 'co', label: 'Colombia' },
            ]}
            placeholder="País"
          />
        </AppField>
      </div>
    </div>
  )
}

export { AppSelectShowcase }
