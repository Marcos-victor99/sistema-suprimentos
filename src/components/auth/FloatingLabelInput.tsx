/**
 * FloatingLabelInput - Input com label flutuante animado
 * Design moderno com validação visual
 */

import React, { useState, useId } from 'react'

interface FloatingLabelInputProps {
  id?: string
  name: string
  type?: 'text' | 'email' | 'password' | 'tel'
  label: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void
  error?: string
  required?: boolean
  autoComplete?: string
  placeholder?: string
  disabled?: boolean
  className?: string
  icon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export function FloatingLabelInput({
  id,
  name,
  type = 'text',
  label,
  value,
  onChange,
  onBlur,
  onFocus,
  error,
  required = false,
  autoComplete,
  placeholder,
  disabled = false,
  className = '',
  icon,
  rightIcon
}: FloatingLabelInputProps) {
  const [isFocused, setIsFocused] = useState(false)
  const generatedId = useId()
  const inputId = id || generatedId

  const hasValue = value.length > 0
  const shouldFloat = isFocused || hasValue

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true)
    onFocus?.(e)
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false)
    onBlur?.(e)
  }

  return (
    <div className={`relative ${className}`}>
      {/* Container do input com bordas e estados */}
      <div className={`
        relative border-2 rounded-lg transition-all duration-200 ease-in-out
        ${error 
          ? 'border-red-300 bg-red-50' 
          : isFocused 
            ? 'border-blue-500 bg-white shadow-sm' 
            : 'border-gray-300 bg-white hover:border-gray-400'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}>
        
        {/* Ícone esquerdo */}
        {icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
            {icon}
          </div>
        )}

        {/* Input field */}
        <input
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          required={required}
          autoComplete={autoComplete}
          placeholder={isFocused ? placeholder : ''}
          disabled={disabled}
          className={`
            block w-full bg-transparent border-none outline-none text-gray-900 text-sm
            transition-all duration-200 ease-in-out
            ${icon ? 'pl-10' : 'pl-4'}
            ${rightIcon ? 'pr-10' : 'pr-4'}
            ${shouldFloat ? 'pt-6 pb-2' : 'py-4'}
            disabled:cursor-not-allowed
          `}
        />

        {/* Label flutuante */}
        <label
          htmlFor={inputId}
          className={`
            absolute left-4 transition-all duration-200 ease-in-out pointer-events-none
            ${icon ? 'left-10' : 'left-4'}
            ${shouldFloat 
              ? 'top-2 text-xs font-medium' 
              : 'top-1/2 transform -translate-y-1/2 text-sm'
            }
            ${error 
              ? 'text-red-600' 
              : isFocused 
                ? 'text-blue-600' 
                : 'text-gray-500'
            }
          `}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>

        {/* Ícone direito */}
        {rightIcon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            {rightIcon}
          </div>
        )}
      </div>

      {/* Mensagem de erro */}
      {error && (
        <div className="mt-1 flex items-center">
          <svg className="w-4 h-4 text-red-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="text-sm text-red-600">{error}</span>
        </div>
      )}

      {/* Indicador de focus (linha animada) */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500 transform transition-transform duration-200 ease-in-out origin-center
        ${isFocused && !error ? 'scale-x-100' : 'scale-x-0'}
      `} />
    </div>
  )
}

export default FloatingLabelInput