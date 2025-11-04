import { Button, type ButtonProps } from './button'

interface CTAButtonProps extends ButtonProps {
  children: React.ReactNode
}

export function CTAButton({ children, ...props }: CTAButtonProps) {
  return (
    <Button size="lg" className="font-semibold" {...props}>
      {children}
    </Button>
  )
}

