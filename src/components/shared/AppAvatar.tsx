import { type ComponentProps } from 'react'
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarBadge,
  AvatarGroup,
  AvatarGroupCount,
} from '@/components/ui/avatar'

function AppAvatarRoot(props: ComponentProps<typeof Avatar>) {
  return <Avatar {...props} />
}

function AppAvatarImage(props: ComponentProps<typeof AvatarImage>) {
  return <AvatarImage {...props} />
}

function AppAvatarFallback(props: ComponentProps<typeof AvatarFallback>) {
  return <AvatarFallback {...props} />
}

function AppAvatarBadge(props: ComponentProps<typeof AvatarBadge>) {
  return <AvatarBadge {...props} />
}

function AppAvatarGroup(props: ComponentProps<typeof AvatarGroup>) {
  return <AvatarGroup {...props} />
}

function AppAvatarGroupCount(props: ComponentProps<typeof AvatarGroupCount>) {
  return <AvatarGroupCount {...props} />
}

export {
  AppAvatarRoot as AppAvatar,
  AppAvatarImage,
  AppAvatarFallback,
  AppAvatarBadge,
  AppAvatarGroup,
  AppAvatarGroupCount,
}
