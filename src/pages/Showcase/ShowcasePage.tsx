import { AppAccordionShowcase } from './components/AppAccordionShowcase'
import { AppAvatarShowcase } from './components/AppAvatarShowcase'
import { AppButtonShowcase } from './components/AppButtonShowcase'
import { AppCheckboxShowcase } from './components/AppCheckboxShowcase'
import { AppFieldShowcase } from './components/AppFieldShowcase'
import { AppInputShowcase } from './components/AppInputShowcase'
import { AppSelectShowcase } from './components/AppSelectShowcase'
import { AppTextareaShowcase } from './components/AppTextareaShowcase'
import type { ReactNode } from 'react'

const sections: { title: string; component: ReactNode }[] = [
  { title: 'AppButton', component: <AppButtonShowcase /> },
  { title: 'AppAvatar', component: <AppAvatarShowcase /> },
  { title: 'AppCheckbox', component: <AppCheckboxShowcase /> },
  { title: 'AppAccordion', component: <AppAccordionShowcase /> },
  { title: 'AppInput', component: <AppInputShowcase /> },
  { title: 'AppTextarea', component: <AppTextareaShowcase /> },
  { title: 'AppSelect', component: <AppSelectShowcase /> },
  { title: 'AppField', component: <AppFieldShowcase /> },
]

function ShowcasePage() {
  return (
    <div className="min-h-svh bg-linear-to-b from-background to-muted/30">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Component Showcase</h1>
          <p className="mt-2 text-muted-foreground">
            Visual reference for all shared components and their available variants.
          </p>
        </header>

        <div className="columns-1 gap-5 md:columns-2 lg:columns-3 *:mb-5">
          {sections.map((section) => (
            <article
              key={section.title}
              className="break-inside-avoid rounded-xl border bg-card p-5 shadow-xs transition-shadow hover:shadow-sm"
            >
              <header className="mb-4 border-b pb-2">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {section.title}
                </h2>
              </header>
              {section.component}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ShowcasePage
