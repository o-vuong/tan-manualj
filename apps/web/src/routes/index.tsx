import { createFileRoute } from '@tanstack/react-router'
import { PageWrapper } from '../components/layout/PageWrapper'
import { Hero } from '../components/marketing/Hero'
import { Features } from '../components/marketing/Features'
import { Benefits } from '../components/marketing/Benefits'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <PageWrapper>
      <Hero />
      <Features />
      <Benefits />
    </PageWrapper>
  )
}

