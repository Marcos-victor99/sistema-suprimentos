/**
 * Componente de upload de arquivos
 * Substitui funcionalidade do Supabase Storage com sistema local
 */

import React, { useState, useRef, useCallback } from 'react'
import { toast } from 'sonner'
import { fileStorage } from '@/lib/upload/LocalFileStorage'

export interface FileUploadProps {
  // Configurações básicas
  configType?: 'documents' | 'images' | 'attachments'
  multiple?: boolean
  maxFiles?: number
  
  // Callbacks
  onUploadSuccess?: (files: any[]) => void
  onUploadError?: (error: string) => void
  onFilesSelected?: (files: FileList) => void
  
  // Customização visual
  className?: string
  disabled?: boolean
  accept?: string
  showPreview?: boolean
  showProgress?: boolean
  
  // Textos customizáveis
  placeholder?: string
  uploadButtonText?: string
  maxSizeText?: string
  
  // Metadados
  userId?: string
  category?: string
  description?: string
}

interface UploadProgress {
  fileName: string
  progress: number
  status: 'pending' | 'uploading' | 'completed' | 'error'
  error?: string
}

export function FileUpload({
  configType = 'documents',
  multiple = false,
  maxFiles = 5,
  onUploadSuccess,
  onUploadError,
  onFilesSelected,
  className = '',
  disabled = false,
  accept,
  showPreview = true,
  showProgress = true,
  placeholder = "Clique para selecionar arquivos ou arraste-os aqui",
  uploadButtonText = "Fazer Upload",
  maxSizeText = "Tamanho máximo: 10MB",
  userId,
  category,
  description
}: FileUploadProps) {

  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null)
  const [uploadProgress, setUploadProgress] = useState<UploadProgress[]>([])
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle file selection
  const handleFileSelect = useCallback((files: FileList) => {
    if (disabled || isUploading) return

    // Validate number of files
    if (multiple && files.length > maxFiles) {
      toast.error(`Máximo de ${maxFiles} arquivos permitido`)
      return
    }

    setSelectedFiles(files)
    onFilesSelected?.(files)

    // Initialize upload progress
    const initialProgress: UploadProgress[] = Array.from(files).map(file => ({
      fileName: file.name,
      progress: 0,
      status: 'pending'
    }))
    setUploadProgress(initialProgress)

  }, [disabled, isUploading, multiple, maxFiles, onFilesSelected])

  // Handle input change
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (files && files.length > 0) {
      handleFileSelect(files)
    }
  }

  // Handle drag and drop
  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!disabled && !isUploading) {
      setIsDragging(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)

    if (disabled || isUploading) return

    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      handleFileSelect(files)
    }
  }

  // Upload files
  const handleUpload = async () => {
    if (!selectedFiles || selectedFiles.length === 0 || isUploading) return

    setIsUploading(true)
    const results: any[] = []

    try {
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i]
        
        // Update progress - start uploading
        setUploadProgress(prev => prev.map((p, idx) => 
          idx === i ? { ...p, status: 'uploading', progress: 0 } : p
        ))

        try {
          // Simulate upload progress (since we don't have real-time progress from our API)
          const progressInterval = setInterval(() => {
            setUploadProgress(prev => prev.map((p, idx) => 
              idx === i && p.progress < 90 
                ? { ...p, progress: p.progress + 10 } 
                : p
            ))
          }, 100)

          // Create FormData for API upload
          const formData = new FormData()
          formData.append(multiple ? 'files' : 'file', file)
          if (userId) formData.append('userId', userId)
          if (category) formData.append('category', category)
          if (description) formData.append('description', description)

          // Use appropriate endpoint based on multiple flag
          const endpoint = multiple ? '/api/upload-multiple' : '/api/upload'
          const response = await fetch(endpoint, {
            method: 'POST',
            body: formData
          })

          clearInterval(progressInterval)

          const result = await response.json()

          if (result.success) {
            // Update progress - completed
            setUploadProgress(prev => prev.map((p, idx) => 
              idx === i ? { ...p, status: 'completed', progress: 100 } : p
            ))

            if (multiple && result.data) {
              results.push(...result.data)
            } else if (result.file || result.data) {
              results.push(result.file || result.data)
            }
          } else {
            throw new Error(result.error || 'Erro no upload')
          }

        } catch (fileError) {
          console.error(`Erro no upload do arquivo ${file.name}:`, fileError)
          
          // Update progress - error
          setUploadProgress(prev => prev.map((p, idx) => 
            idx === i ? { 
              ...p, 
              status: 'error', 
              progress: 0,
              error: fileError.message 
            } : p
          ))
        }
      }

      // Check if all uploads completed successfully
      const successfulUploads = results.filter(r => r)
      
      if (successfulUploads.length > 0) {
        toast.success(`${successfulUploads.length} arquivo(s) enviado(s) com sucesso`)
        onUploadSuccess?.(successfulUploads)
        
        // Clear selection after successful upload
        setSelectedFiles(null)
        setUploadProgress([])
        if (fileInputRef.current) {
          fileInputRef.current.value = ''
        }
      }

      if (results.length !== successfulUploads.length) {
        const failedCount = results.length - successfulUploads.length
        toast.error(`${failedCount} arquivo(s) falharam no upload`)
        onUploadError?.(`${failedCount} arquivo(s) não puderam ser enviados`)
      }

    } catch (error) {
      console.error('Erro geral no upload:', error)
      toast.error('Erro inesperado no upload')
      onUploadError?.(error.message)
    } finally {
      setIsUploading(false)
    }
  }

  // Clear selection
  const handleClear = () => {
    setSelectedFiles(null)
    setUploadProgress([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Get file size display
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div className={`file-upload-container ${className}`}>
      {/* Drop Zone */}
      <div
        className={`
          border-2 border-dashed rounded-lg p-6 text-center transition-colors
          ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-blue-400'}
        `}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={accept}
          onChange={handleInputChange}
          disabled={disabled}
          className="hidden"
        />

        <div className="space-y-2">
          <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
            <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="text-gray-600">
            <p className="text-sm">{placeholder}</p>
            <p className="text-xs text-gray-400 mt-1">{maxSizeText}</p>
          </div>
        </div>
      </div>

      {/* Selected Files Preview */}
      {showPreview && selectedFiles && selectedFiles.length > 0 && (
        <div className="mt-4 space-y-2">
          <h4 className="text-sm font-medium text-gray-700">
            Arquivos Selecionados ({selectedFiles.length})
          </h4>
          <div className="space-y-2">
            {Array.from(selectedFiles).map((file, index) => (
              <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{file.name}</p>
                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                </div>
                
                {/* Progress Bar */}
                {showProgress && uploadProgress[index] && (
                  <div className="flex-1 mx-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            uploadProgress[index].status === 'completed' ? 'bg-green-500' :
                            uploadProgress[index].status === 'error' ? 'bg-red-500' :
                            uploadProgress[index].status === 'uploading' ? 'bg-blue-500' : 'bg-gray-300'
                          }`}
                          style={{ width: `${uploadProgress[index].progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">
                        {uploadProgress[index].progress}%
                      </span>
                    </div>
                    {uploadProgress[index].error && (
                      <p className="text-xs text-red-500 mt-1">{uploadProgress[index].error}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      {selectedFiles && selectedFiles.length > 0 && (
        <div className="mt-4 flex space-x-2">
          <button
            onClick={handleUpload}
            disabled={disabled || isUploading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isUploading ? 'Enviando...' : uploadButtonText}
          </button>
          <button
            onClick={handleClear}
            disabled={disabled || isUploading}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Limpar
          </button>
        </div>
      )}
    </div>
  )
}

export default FileUpload