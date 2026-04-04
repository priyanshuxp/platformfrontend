'use client'

import { toast as sonnerToast } from 'sonner'

type Toast = {
  title?: React.ReactNode
  description?: React.ReactNode
  action?: {
    label: string
    onClick: () => void
  }
}

function toast({ title, description, action }: Toast) {
  const id = sonnerToast(title as string, {
    description,
    action,
  })

  return {
    id,
    dismiss: () => sonnerToast.dismiss(id),
    update: (props: Toast) =>
      sonnerToast(props.title as string, {
        id,
        description: props.description,
        action: props.action,
      }),
  }
}

function useToast() {
  return {
    toast,
    dismiss: sonnerToast.dismiss,
  }
}

export { toast, useToast }