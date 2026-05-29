import { AppInput } from '@/components/shared/AppInput'

function AppInputShowcase() {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          States
        </p>
        <div className="flex flex-col gap-3">
          <AppInput placeholder="Default" />
          <AppInput placeholder="Disabled" disabled />
          <AppInput placeholder="With value" defaultValue="Texto" />
          <AppInput type="file" />
        </div>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Types
        </p>
        <div className="flex flex-col gap-3">
          <AppInput type="email" placeholder="Email" />
          <AppInput type="password" placeholder="Password" defaultValue="123" />
          <AppInput type="number" placeholder="Number" />
        </div>
      </div>
    </div>
  )
}

export { AppInputShowcase }
