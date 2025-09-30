import { type ButtonHTMLAttributes, type ReactNode } from 'react'
import styles from './Button.module.css'

export interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary'
  isLoading?: boolean
  children: ReactNode
}

export const Button = ({
  variant = 'primary',
  isLoading = false,
  disabled,
  className = '',
  type = 'button',
  onClick,
  children,
  ...props
}: IButtonProps) => {
  const arrButtonClasses = [
    styles.button,
    styles[variant],
    isLoading ? styles.loading : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={arrButtonClasses}
      disabled={disabled || isLoading}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  )
}
