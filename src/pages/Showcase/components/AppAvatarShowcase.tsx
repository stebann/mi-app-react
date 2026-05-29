import {
  AppAvatar,
  AppAvatarImage,
  AppAvatarFallback,
  AppAvatarBadge,
  AppAvatarGroup,
  AppAvatarGroupCount,
} from '@/components/shared/AppAvatar'

const sizes = ['sm', 'default', 'lg'] as const

function AppAvatarShowcase() {
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Sizes
        </p>
        <div className="flex flex-wrap items-end gap-4">
          {sizes.map((size) => (
            <AppAvatar key={size} size={size}>
              <AppAvatarImage src="https://github.com/shadcn.png" alt="user" />
              <AppAvatarFallback>CN</AppAvatarFallback>
            </AppAvatar>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Fallback
        </p>
        <div className="flex flex-wrap items-end gap-4">
          {sizes.map((size) => (
            <AppAvatar key={size} size={size}>
              <AppAvatarFallback>JD</AppAvatarFallback>
            </AppAvatar>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Badge
        </p>
        <div className="flex flex-wrap items-end gap-4">
          {sizes.map((size) => (
            <AppAvatar key={size} size={size}>
              <AppAvatarImage src="https://github.com/shadcn.png" alt="user" />
              <AppAvatarFallback>CN</AppAvatarFallback>
              <AppAvatarBadge />
            </AppAvatar>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Group
        </p>
        <AppAvatarGroup>
          <AppAvatar>
            <AppAvatarImage src="https://github.com/shadcn.png" alt="user" />
            <AppAvatarFallback>CN</AppAvatarFallback>
          </AppAvatar>
          <AppAvatar>
            <AppAvatarFallback>JD</AppAvatarFallback>
          </AppAvatar>
          <AppAvatar>
            <AppAvatarFallback>AB</AppAvatarFallback>
          </AppAvatar>
          <AppAvatarGroupCount>+3</AppAvatarGroupCount>
        </AppAvatarGroup>
      </div>
    </div>
  )
}

export { AppAvatarShowcase }
