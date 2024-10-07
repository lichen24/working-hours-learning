import React from "react"
import { InputProps } from "@chakra-ui/react"

export interface Field {
  id: string
  label: string
  type: string
  placeholder: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  props?: Omit<InputProps, "type" | "placeholder" | "value" | "onChange">
}

export interface LinkProps {
  text: string
  href: string
}

export interface AuthFormProps {
  title: string
  subtitle: string
  fields: Field[]
  submitButtonText: string
  additionalLink?: LinkProps
  resetPasswordLink?: LinkProps
  onSubmit: (event: React.FormEvent<HTMLDivElement>) => void
}