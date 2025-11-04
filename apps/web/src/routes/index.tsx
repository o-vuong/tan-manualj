import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Manual J HVAC Load Calculator</h1>
      <p className="mt-4 text-gray-600">Welcome to the Manual J v8 Load Calculator</p>
    </div>
  )
}

