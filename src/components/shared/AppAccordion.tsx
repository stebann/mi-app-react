import { type ComponentProps } from 'react'
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@/components/ui/accordion'

function AppAccordion(props: ComponentProps<typeof Accordion>) {
  return <Accordion {...props} />
}

function AppAccordionItem(props: ComponentProps<typeof AccordionItem>) {
  return <AccordionItem {...props} />
}

function AppAccordionTrigger(props: ComponentProps<typeof AccordionTrigger>) {
  return <AccordionTrigger {...props} />
}

function AppAccordionContent(props: ComponentProps<typeof AccordionContent>) {
  return <AccordionContent {...props} />
}

export { AppAccordion, AppAccordionItem, AppAccordionTrigger, AppAccordionContent }
