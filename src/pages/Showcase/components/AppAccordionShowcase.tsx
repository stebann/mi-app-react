import {
  AppAccordion,
  AppAccordionItem,
  AppAccordionTrigger,
  AppAccordionContent,
} from '@/components/shared/AppAccordion'

function AppAccordionShowcase() {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Single
        </p>
        <AppAccordion type="single" collapsible className="w-full">
          <AppAccordionItem value="1">
            <AppAccordionTrigger>¿Cómo funciona?</AppAccordionTrigger>
            <AppAccordionContent>
              Es un acordeón que permite mostrar y ocultar contenido.
            </AppAccordionContent>
          </AppAccordionItem>
          <AppAccordionItem value="2">
            <AppAccordionTrigger>¿Es accesible?</AppAccordionTrigger>
            <AppAccordionContent>
              Sí, usa Radix UI que cumple con WAI-ARIA.
            </AppAccordionContent>
          </AppAccordionItem>
        </AppAccordion>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
          Multiple
        </p>
        <AppAccordion type="multiple" className="w-full">
          <AppAccordionItem value="1">
            <AppAccordionTrigger>Item 1</AppAccordionTrigger>
            <AppAccordionContent>Contenido del primer item.</AppAccordionContent>
          </AppAccordionItem>
          <AppAccordionItem value="2">
            <AppAccordionTrigger>Item 2</AppAccordionTrigger>
            <AppAccordionContent>Contenido del segundo item.</AppAccordionContent>
          </AppAccordionItem>
        </AppAccordion>
      </div>
    </div>
  )
}

export { AppAccordionShowcase }
