import * as React from 'react'
import { useForm, useField, type FieldApi, type FormApi, type Validator } from '@tanstack/react-form'
import { z } from 'zod'
import { cn } from '../../lib/utils'
import { Label } from './label'

// Re-export TanStack Form types for convenience
export type { FieldApi, FormApi, Validator }

// Form wrapper component - creates a render prop pattern
export function createAppForm<TFormData>(form: FormApi<TFormData, any>) {
  const AppFormWrapper = ({ children }: { children: React.ReactNode }) => <>{children}</>

  const AppFieldWrapper = <TFieldValue,>({
    name,
    children,
  }: {
    name: keyof TFormData | string
    children: (field: FieldApi<TFieldValue, TFormData, any, any> & {
      Field: typeof Field
      FieldLabel: typeof FieldLabel
      FieldControl: typeof FieldControl
      FieldDescription: typeof FieldDescription
      FieldError: typeof FieldError
    }) => React.ReactNode
  }) => {
    // Use form.Field component pattern instead of useField hook
    // This ensures proper form context and store access
    return (
      <form.Field
        name={name as any}
        children={(field) => {
          // Attach Field sub-components to the field API
          const fieldWithComponents = {
            ...field,
            Field,
            FieldLabel,
            FieldControl,
            FieldDescription,
            FieldError,
          } as any

          return <>{children(fieldWithComponents)}</>
        }}
      />
    )
  }

  return {
    AppForm: AppFormWrapper,
    AppField: AppFieldWrapper,
  }
}

// Field sub-components
interface FieldProps {
  className?: string
  children?: React.ReactNode
}

export function Field({ className, children, ...props }: FieldProps & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('space-y-1.5', className)} {...props}>
      {children}
    </div>
  )
}

export function FieldLabel({
  className,
  children,
  ...props
}: FieldProps & React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <Label className={cn('text-sm font-medium', className)} {...props}>
      {children}
    </Label>
  )
}

export function FieldControl({
  className,
  children,
  ...props
}: FieldProps & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('', className)} {...props}>
      {children}
    </div>
  )
}

export function FieldDescription({
  className,
  children,
  ...props
}: FieldProps & React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-muted-foreground', className)} {...props}>
      {children}
    </p>
  )
}

export function FieldError({
  className,
  children,
  ...props
}: FieldProps & React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('text-sm text-destructive', className)} {...props}>
      {children}
    </p>
  )
}

// Hook for creating forms with Zod validation
interface UseAppFormOptions<TFormData> {
  defaultValues: TFormData
  validators?: {
    onChange?: z.ZodSchema<TFormData>
    onBlur?: z.ZodSchema<TFormData>
    onDynamic?: z.ZodSchema<TFormData>
  }
  onSubmit: (values: TFormData) => void | Promise<void>
}

// Custom zod validator for TanStack Form
function createZodValidator<T>(schema: z.ZodSchema<T>): Validator<T, unknown> {
  return ({ value }) => {
    const result = schema.safeParse(value)
    if (result.success) {
      return undefined
    }
    return result.error.errors.map(err => err.message).join(', ')
  }
}

export function useAppForm<TFormData extends Record<string, any>>({
  defaultValues,
  validators,
  onSubmit,
}: UseAppFormOptions<TFormData>) {
  const form = useForm<TFormData>({
    defaultValues,
    onSubmit: async ({ value }) => {
      await onSubmit(value)
    },
    validators: validators
      ? {
          onChange: validators.onChange
            ? createZodValidator(validators.onChange)
            : undefined,
          onBlur: validators.onBlur ? createZodValidator(validators.onBlur) : undefined,
          onDynamic: validators.onDynamic
            ? createZodValidator(validators.onDynamic)
            : undefined,
        }
      : undefined,
  })

  return form
}

