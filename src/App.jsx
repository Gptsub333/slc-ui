import React, { useState, useCallback, useEffect, useRef } from 'react'
import axios from 'axios'

const TASKS = [
  {
    id: 'rice-grains-analysis',
    name: 'Rice Grain Analysis',
    description: 'Advanced AI analysis of rice grain quality, size distribution, and characteristics with precision metrics',
    icon: '🌾',
    gradient: 'from-emerald-400 via-green-500 to-teal-600',
    hoverGradient: 'hover:from-emerald-500 hover:via-green-600 hover:to-teal-700',
    category: 'Agriculture',
    endpoint: '/api/demo_backend_v2/analyze_rice_grains',
    features: ['Quality Assessment', 'Size Analysis', 'Defect Detection']
  },
  {
    id: 'grain-quality-analysis',
    name: 'Grain Quality Assessment',
    description: 'Comprehensive grain quality evaluation with grade classification and market value analysis',
    icon: '🔬',
    gradient: 'from-blue-400 via-indigo-500 to-purple-600',
    hoverGradient: 'hover:from-blue-500 hover:via-indigo-600 hover:to-purple-700',
    category: 'Quality Control',
    endpoint: '/api/demo_backend_v2/analyze_grain_quality',
    features: ['Grade Classification', 'Quality Metrics', 'Market Analysis']
  },
  {
    id: 'rice-variety-identification',
    name: 'Rice Variety Detection',
    description: 'Identify and classify rice varieties using advanced computer vision and machine learning',
    icon: '🎯',
    gradient: 'from-orange-400 via-red-500 to-pink-600',
    hoverGradient: 'hover:from-orange-500 hover:via-red-600 hover:to-pink-700',
    category: 'Classification',
    endpoint: '/api/demo_backend_v2/identify_rice_variety',
    features: ['Variety ID', 'Origin Tracking', 'Breed Analysis']
  },
  {
    id: 'commodity-classification',
    name: 'Commodity Classification',
    description: 'Smart commodity type identification and categorization with detailed property analysis',
    icon: '📦',
    gradient: 'from-amber-400 via-yellow-500 to-orange-600',
    hoverGradient: 'hover:from-amber-500 hover:via-yellow-600 hover:to-orange-700',
    category: 'Logistics',
    endpoint: '/api/demo_backend_v2/classify_commodity',
    features: ['Type Detection', 'Property Analysis', 'Category Mapping']
  },
  {
    id: 'invoice-extraction',
    name: 'Invoice Data Extraction',
    description: 'Extract structured data from invoices with OCR and intelligent field recognition',
    icon: '📋',
    gradient: 'from-violet-400 via-purple-500 to-indigo-600',
    hoverGradient: 'hover:from-violet-500 hover:via-purple-600 hover:to-indigo-700',
    category: 'Document Processing',
    endpoint: '/invoice_extraction',
    features: ['Text Extraction', 'Field Recognition', 'Data Validation']
  },
  {
    id: 'number-plate-extraction',
    name: 'License Plate Reader',
    description: 'Advanced license plate detection and character recognition for vehicle identification',
    icon: '🚗',
    gradient: 'from-cyan-400 via-blue-500 to-indigo-600',
    hoverGradient: 'hover:from-cyan-500 hover:via-blue-600 hover:to-indigo-700',
    category: 'Vehicle Recognition',
    endpoint: '/number_plate_extraction',
    features: ['Plate Detection', 'Character Recognition', 'Region Analysis']
  },
  {
    id: 'rice-bags-detection',
    name: 'Rice Bag Counter',
    description: 'Automated counting and analysis of rice bags with volume estimation capabilities',
    icon: '🛍️',
    gradient: 'from-teal-400 via-green-500 to-emerald-600',
    hoverGradient: 'hover:from-teal-500 hover:via-green-600 hover:to-emerald-700',
    category: 'Inventory',
    endpoint: '/rice_bags_detection',
    features: ['Bag Counting', 'Volume Estimation', 'Stack Analysis']
  },
  {
    id: 'weigh-bridge-slip-detection',
    name: 'Weigh Bridge Analytics',
    description: 'Extract and analyze data from weigh bridge slips with weight verification',
    icon: '⚖️',
    gradient: 'from-rose-400 via-pink-500 to-red-600',
    hoverGradient: 'hover:from-rose-500 hover:via-pink-600 hover:to-red-700',
    category: 'Weight Analysis',
    endpoint: '/weigh_bridge_slip_detection',
    features: ['Weight Extraction', 'Data Verification', 'Report Generation']
  }
]

const STATS = [
  { icon: '👥', label: 'Active Users', value: 'Many', color: 'text-blue-600' },
]

// Enhanced Error Boundary
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-pink-50 to-rose-100 flex items-center justify-center p-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-md w-full border border-red-100">
            <div className="text-center">
                             <div className="w-20 h-20 bg-gradient-to-r from-red-400 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
                 <span className="text-4xl">⚠️</span>
               </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Oops! Something went wrong</h2>
              <p className="text-gray-600 mb-8">
                We encountered an unexpected error. Don't worry, this has been logged and we're working on it.
              </p>
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Refresh Application
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

// Floating particles background
const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-blue-200 rounded-full opacity-30 animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  )
}

// Enhanced file upload component
const ImageUploadZone = ({ 
  onFileSelect, 
  preview, 
  file, 
  selectedTask, 
  isDragOver, 
  onDragOver, 
  onDragLeave, 
  onDrop,
  loading 
}) => {
  const fileInputRef = useRef(null)

  const handleClick = () => {
    if (!loading) {
      fileInputRef.current?.click()
    }
  }

  return (
    <div className="space-y-6">
      <div
        className={`relative group cursor-pointer transition-all duration-500 transform ${
          isDragOver ? 'scale-105' : 'hover:scale-102'
        } ${loading ? 'pointer-events-none opacity-60' : ''}`}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={handleClick}
      >
        <div className={`
          relative overflow-hidden rounded-3xl border-2 border-dashed transition-all duration-500
          ${isDragOver 
            ? `border-blue-400 bg-gradient-to-br ${selectedTask?.gradient} bg-opacity-10` 
            : preview 
              ? 'border-green-300 bg-green-50' 
              : 'border-gray-300 hover:border-blue-400 bg-gradient-to-br from-gray-50 to-white hover:from-blue-50 hover:to-indigo-50'
          }
          ${preview ? 'p-4' : 'p-12'}
        `}>
          {preview ? (
            <div className="space-y-6">
              <div className="relative group">
                <img 
                  src={preview} 
                  alt="Upload preview" 
                  className="max-w-full h-64 md:h-80 object-contain rounded-2xl mx-auto shadow-lg ring-1 ring-gray-200"
                />
                <div className="absolute top-3 right-3">
                  <div className="flex items-center space-x-2">
                    <div className={`px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${selectedTask?.gradient} shadow-lg`}>
                      {file?.type.split('/')[1]?.toUpperCase()}
                    </div>
                    <div className="px-3 py-1 rounded-full text-xs font-semibold text-green-800 bg-green-100 shadow-lg">
                      ✓ Ready
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-200">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-gray-700">Filename:</span>
                    <p className="text-gray-600 truncate">{file?.name}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-gray-700">Size:</span>
                    <p className="text-gray-600">
                      {file?.size > 1024 * 1024 
                        ? (file?.size / 1024 / 1024).toFixed(2) + ' MB' 
                        : (file?.size / 1024).toFixed(1) + ' KB'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center space-y-6">
              <div className="relative">
                <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${selectedTask?.gradient} flex items-center justify-center mx-auto shadow-lg group-hover:shadow-xl transition-all duration-500 ${isDragOver ? 'animate-pulse' : 'group-hover:scale-110'}`}>
                                     {isDragOver ? (
                     <span className="text-4xl animate-bounce">📤</span>
                   ) : (
                     <span className="text-4xl">{selectedTask?.icon}</span>
                   )}
                </div>
                                 <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                   <span className="text-sm">📷</span>
                 </div>
              </div>
              
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-gray-900">
                  {isDragOver ? 'Drop your image here!' : 'Upload your image'}
                </h3>
                <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
                  {isDragOver 
                    ? 'Release to upload your image for analysis' 
                    : 'Drag and drop an image file or click to browse. We support JPG, PNG, WebP, and more.'
                  }
                </p>
                
                <div className="flex flex-wrap justify-center gap-2 text-xs text-gray-500">
                  <span className="px-3 py-1 bg-gray-100 rounded-full">JPG</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full">PNG</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full">WebP</span>
                  <span className="px-3 py-1 bg-gray-100 rounded-full">Max 10MB</span>
                </div>
                
                                 <button className={`
                   inline-flex items-center px-8 py-4 bg-gradient-to-r ${selectedTask?.gradient} 
                   text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl 
                   transition-all duration-500 transform hover:scale-105 group-hover:scale-110
                   focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50
                 `}>
                   <span className="mr-3">📁</span>
                   Choose Image File
                   <span className="ml-3 group-hover:translate-x-1 transition-transform duration-300">→</span>
                 </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={(e) => onFileSelect(e.target.files[0])}
        className="hidden"
        id="file-input"
      />
    </div>
  )
}

// Enhanced loading component
const AnalysisLoader = ({ selectedTask }) => {
  const [currentStep, setCurrentStep] = useState(0)
  const steps = [
    { label: 'Preprocessing image...', icon: '📷' },
    { label: 'Running AI analysis...', icon: '🧠' },
    { label: 'Extracting insights...', icon: '✨' },
    { label: 'Generating report...', icon: '✅' }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % steps.length)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center justify-center py-16">
      <div className="text-center space-y-8 max-w-md">
        <div className="relative">
                     <div className={`w-28 h-28 rounded-full bg-gradient-to-r ${selectedTask?.gradient} flex items-center justify-center mx-auto shadow-2xl`}>
             <span className="text-4xl animate-spin">⚡</span>
           </div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white to-transparent opacity-30 animate-pulse"></div>
        </div>
        
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-gray-900">Analyzing Your Image</h3>
          <p className="text-gray-600">Our AI is processing your image with state-of-the-art algorithms</p>
        </div>
        
        <div className="space-y-4">
                     {steps.map((step, index) => (
             <div
               key={index}
               className={`flex items-center justify-center space-x-3 transition-all duration-500 ${
                 index === currentStep ? 'opacity-100 scale-110' : 'opacity-50'
               }`}
             >
               <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                 index === currentStep 
                   ? `bg-gradient-to-r ${selectedTask?.gradient} shadow-lg` 
                   : 'bg-gray-200'
               }`}>
                 <span className={`text-sm ${index === currentStep ? 'text-white' : 'text-gray-500'}`}>
                   {step.icon}
                 </span>
               </div>
               <span className={`text-sm font-medium ${
                 index === currentStep ? 'text-gray-900' : 'text-gray-500'
               }`}>
                 {step.label}
               </span>
             </div>
           ))}
        </div>
        
                 <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
           <p className="text-blue-700 text-sm font-medium">
             <span className="mr-2">✨</span>
             Pro Tip: Higher resolution images typically yield more accurate results
           </p>
         </div>
      </div>
    </div>
  )
}

function App() {
  const [selectedTask, setSelectedTask] = useState(null)
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const [networkError, setNetworkError] = useState(false)

  // Enhanced file selection with validation
  const handleFileSelect = useCallback((selectedFile) => {
    try {
      if (!selectedFile) return

      // File size validation (10MB limit)
      if (selectedFile.size > 10 * 1024 * 1024) {
        setError('File size too large. Please select an image under 10MB.')
        return
      }

      // File type validation
      if (!selectedFile.type.startsWith('image/')) {
        setError('Please select a valid image file (JPG, PNG, WebP, etc.)')
        return
      }

      setFile(selectedFile)
      setError(null)
      setNetworkError(false)
      setAnalysis(null)
      
      const reader = new FileReader()
      reader.onload = (e) => setPreview(e.target.result)
      reader.onerror = () => setError('Failed to read the image file. Please try another image.')
      reader.readAsDataURL(selectedFile)
    } catch (err) {
      console.error('File selection error:', err)
      setError('Failed to process the selected file. Please try again.')
    }
  }, [])

  const handleDragOver = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(true)
  }, [])

  const handleDragLeave = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
  }, [])

  const handleDrop = useCallback((e) => {
    e.preventDefault()
    setIsDragOver(false)
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) handleFileSelect(droppedFile)
  }, [handleFileSelect])

  // Format invoice data for better display
  const formatInvoiceData = (invoiceText) => {
    try {
      // Split the text into lines
      const lines = invoiceText.split('\n')
      let formattedHtml = '<div class="space-y-6">'
      
      // Process each line
      lines.forEach((line, index) => {
        const trimmedLine = line.trim()
        
        if (!trimmedLine) {
          formattedHtml += '<div class="mb-4"></div>'
          return
        }
        
        // Handle main invoice details
        if (trimmedLine.includes('Invoice Number:')) {
          const value = trimmedLine.split(':')[1]?.trim()
          formattedHtml += `
            <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
              <div class="flex items-center">
                <span class="text-blue-600 font-semibold mr-2">📄</span>
                <span class="text-gray-700 font-medium">Invoice Number:</span>
                <span class="text-gray-900 font-bold ml-2">${value}</span>
              </div>
            </div>
          `
        } else if (trimmedLine.includes('Date of Issue:')) {
          const value = trimmedLine.split(':')[1]?.trim()
          formattedHtml += `
            <div class="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
              <div class="flex items-center">
                <span class="text-green-600 font-semibold mr-2">📅</span>
                <span class="text-gray-700 font-medium">Date of Issue:</span>
                <span class="text-gray-900 font-bold ml-2">${value}</span>
              </div>
            </div>
          `
        } else if (trimmedLine.includes('Vendor Name:')) {
          const value = trimmedLine.split(':')[1]?.trim()
          formattedHtml += `
            <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-r-lg">
              <div class="flex items-center">
                <span class="text-purple-600 font-semibold mr-2">🏢</span>
                <span class="text-gray-700 font-medium">Vendor Name:</span>
                <span class="text-gray-900 font-bold ml-2">${value}</span>
              </div>
            </div>
          `
        } else if (trimmedLine.includes('Total Amount Due:')) {
          const value = trimmedLine.split(':')[1]?.trim()
          formattedHtml += `
            <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-r-lg">
              <div class="flex items-center">
                <span class="text-orange-600 font-semibold mr-2">💰</span>
                <span class="text-gray-700 font-medium">Total Amount Due:</span>
                <span class="text-gray-900 font-bold ml-2 text-lg">${value}</span>
              </div>
            </div>
          `
        } else if (trimmedLine === 'Line Items:') {
          formattedHtml += `
            <div class="mt-6">
              <h4 class="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <span class="mr-2">📋</span>
                Line Items
              </h4>
              <div class="bg-gray-50 rounded-lg p-4">
          `
        } else if (trimmedLine.startsWith('- Description:')) {
          // Parse line item
          const itemText = trimmedLine.substring(1).trim()
          const parts = itemText.split(',')
          
          let description = ''
          let quantity = ''
          let unitPrice = ''
          let lineTotal = ''
          
          parts.forEach(part => {
            const trimmedPart = part.trim()
            if (trimmedPart.startsWith('Description:')) {
              description = trimmedPart.split(':')[1]?.trim()
            } else if (trimmedPart.startsWith('Quantity:')) {
              quantity = trimmedPart.split(':')[1]?.trim()
            } else if (trimmedPart.startsWith('Unit Price:')) {
              unitPrice = trimmedPart.split(':')[1]?.trim()
            } else if (trimmedPart.startsWith('Line Total:')) {
              lineTotal = trimmedPart.split(':')[1]?.trim()
            }
          })
          
          formattedHtml += `
            <div class="border-b border-gray-200 pb-3 mb-3 last:border-b-0 last:pb-0 last:mb-0">
              <div class="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
                <div class="md:col-span-2">
                  <span class="text-gray-600 font-medium">Description:</span>
                  <span class="text-gray-900 ml-1">${description}</span>
                </div>
                <div>
                  <span class="text-gray-600 font-medium">Qty:</span>
                  <span class="text-gray-900 ml-1">${quantity}</span>
                </div>
                <div>
                  <span class="text-gray-600 font-medium">Price:</span>
                  <span class="text-gray-900 ml-1">${unitPrice}</span>
                </div>
                <div class="md:col-span-4 text-right">
                  <span class="text-gray-600 font-medium">Line Total:</span>
                  <span class="text-gray-900 font-bold ml-1">${lineTotal}</span>
                </div>
              </div>
            </div>
          `
        }
      })
      
      formattedHtml += '</div></div>'
      return formattedHtml
      
    } catch (err) {
      console.error('Error formatting invoice data:', err)
      return `<p class="text-gray-600">Error formatting invoice data: ${err.message}</p>`
    }
     }

   // Format license plate data for better display
   const formatLicensePlateData = (plateText) => {
     try {
       const plateNumber = plateText.trim()
       
       if (!plateNumber) {
         return '<p class="text-gray-600">No license plate detected in the image.</p>'
       }
       
       // Extract state code and number parts for better formatting
       const stateCode = plateNumber.substring(0, 2)
       const districtCode = plateNumber.substring(2, 4)
       const seriesCode = plateNumber.substring(4, 6)
       const numberPart = plateNumber.substring(6)
       
       return `
         <div class="space-y-6">
           <div class="text-center">
             <div class="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-8 rounded-xl shadow-lg">
               <div class="mb-4">
                 <span class="text-4xl">🚗</span>
               </div>
               <h3 class="text-2xl font-bold mb-2">License Plate Detected</h3>
               <div class="bg-white text-gray-900 p-4 rounded-lg font-mono text-3xl font-bold tracking-wider border-2 border-gray-300">
                 ${stateCode} ${districtCode} ${seriesCode} ${numberPart}
               </div>
             </div>
           </div>
           
           <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div class="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
               <div class="flex items-center">
                 <span class="text-blue-600 font-semibold mr-2">🏛️</span>
                 <span class="text-gray-700 font-medium">State Code:</span>
                 <span class="text-gray-900 font-bold ml-2">${stateCode}</span>
               </div>
             </div>
             
             <div class="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
               <div class="flex items-center">
                 <span class="text-green-600 font-semibold mr-2">📍</span>
                 <span class="text-gray-700 font-medium">District Code:</span>
                 <span class="text-gray-900 font-bold ml-2">${districtCode}</span>
               </div>
             </div>
             
             <div class="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-r-lg">
               <div class="flex items-center">
                 <span class="text-purple-600 font-semibold mr-2">🔤</span>
                 <span class="text-gray-700 font-medium">Series Code:</span>
                 <span class="text-gray-900 font-bold ml-2">${seriesCode}</span>
               </div>
             </div>
             
             <div class="bg-orange-50 border-l-4 border-orange-400 p-4 rounded-r-lg">
               <div class="flex items-center">
                 <span class="text-orange-600 font-semibold mr-2">🔢</span>
                 <span class="text-gray-700 font-medium">Number:</span>
                 <span class="text-gray-900 font-bold ml-2">${numberPart}</span>
               </div>
             </div>
           </div>
           
           <div class="bg-gray-50 p-4 rounded-lg">
             <h4 class="text-lg font-semibold text-gray-900 mb-2 flex items-center">
               <span class="mr-2">📋</span>
               Plate Information
             </h4>
             <div class="text-sm text-gray-600 space-y-1">
               <p>• <strong>Format:</strong> Standard license plate format</p>
               <p>• <strong>State:</strong> ${stateCode} </p>
               <p>• <strong>District:</strong> ${districtCode} </p>
               <p>• <strong>Series:</strong> ${seriesCode} </p>
               <p>• <strong>Registration Number:</strong> ${numberPart}</p>
             </div>
           </div>
         </div>
       `
       
     } catch (err) {
       console.error('Error formatting license plate data:', err)
       return `<p class="text-gray-600">Error formatting license plate data: ${err.message}</p>`
     }
   }

   // Enhanced analysis function with actual backend API calls
  const analyzeImage = async () => {
    if (!file || !selectedTask) return

    setLoading(true)
    setError(null)
    setNetworkError(false)
    setAnalysis(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      console.log(`Making request to: http://35.175.174.136:8000${selectedTask.endpoint}`)

      const response = await axios.post(`https://cors-anywhere.herokuapp.com/http://35.175.174.136:8000${selectedTask.endpoint}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000, // 60 second timeout
        validateStatus: (status) => {
          // Accept all status codes to handle them manually
          return true
        }
      })

      console.log('Response received:', response)

      // Check HTTP status
      if (response.status !== 200) {
        throw new Error(`Server returned status ${response.status}: ${response.statusText}`)
      }

      // Validate response format
      if (!response.data) {
        throw new Error('Invalid response format: missing data')
      }

      // Process the response based on task type
      let processedData = response.data

      if (selectedTask.id === 'rice-grains-analysis' || 
          selectedTask.id === 'grain-quality-analysis' || 
          selectedTask.id === 'rice-variety-identification') {
        // For analysis tasks, ensure we have the analysis field
        processedData = {
          analysis: typeof response.data === 'string' ? response.data : response.data.analysis,
          timestamp: response.data.timestamp || Date.now()
        }
      } else if (selectedTask.id === 'invoice-extraction') {
        // Special handling for invoice extraction
        processedData = {
          analysis: response.data.result || response.data,
          timestamp: response.data.timestamp || Date.now(),
          rawData: response.data,
          taskType: 'invoice-extraction'
        }
      } else if (selectedTask.id === 'number-plate-extraction') {
        // Special handling for license plate extraction
        processedData = {
          analysis: response.data.result || response.data,
          timestamp: response.data.timestamp || Date.now(),
          rawData: response.data,
          taskType: 'number-plate-extraction'
        }
      } else {
        // For other tasks (extraction, detection, classification), format the response appropriately
        processedData = {
          analysis: typeof response.data === 'string' ? response.data : JSON.stringify(response.data, null, 2),
          timestamp: response.data.timestamp || Date.now(),
          rawData: response.data
        }
      }

      setAnalysis(processedData)

    } catch (err) {
      console.error('Analysis failed:', err)
      
      let errorMessage = 'Analysis failed. Please try again.'
      
      if (err.code === 'ECONNABORTED') {
        errorMessage = 'Request timed out. The server might be busy or the image too complex. Please try again with a simpler image.'
        setNetworkError(true)
      } else if (err.code === 'ERR_NETWORK') {
        errorMessage = 'Network error. Please check your internet connection and try again.'
        setNetworkError(true)
      } else if (err.response) {
        // Server responded with error status
        const status = err.response.status
        const data = err.response.data
        
        switch (status) {
          case 400:
            errorMessage = data?.detail || 'Invalid request. Please check your image and try again.'
            break
          case 413:
            errorMessage = 'Image file is too large. Please use a smaller image (max 10MB).'
            break
          case 415:
            errorMessage = 'Unsupported file type. Please use JPG, PNG, or GIF images.'
            break
          case 422:
            errorMessage = data?.detail || 'Invalid image format. Please try a different image.'
            break
          case 500:
            errorMessage = 'Server error. Please try again later.'
            break
          case 503:
            errorMessage = 'Service temporarily unavailable. Please try again later.'
            break
          default:
            errorMessage = data?.detail || `Server error (${status}). Please try again.`
        }
      } else if (err.message) {
        errorMessage = err.message
      }
      
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const resetAnalysis = () => {
    setFile(null)
    setPreview(null)
    setAnalysis(null)
    setError(null)
    setNetworkError(false)
  }

  const selectTask = (task) => {
    setSelectedTask(task)
    resetAnalysis()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative">
      <FloatingParticles />
      
      {/* Enhanced Header */}
      <header className="relative bg-white/90 backdrop-blur-md shadow-xl border-b border-gray-200/50 sticky top-0 z-50">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                               <div className="w-12 h-12 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
                 <span className="text-2xl text-white">🧠</span>
               </div>
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                    AI Vision Hub
                  </h1>
                  <p className="text-gray-600 text-sm lg:text-base">Next-generation image analysis platform</p>
                </div>
              </div>
            </div>
            
            {/* Stats */}
                         <div className="hidden lg:flex items-center space-x-6">
               {STATS.map((stat, index) => (
                 <div key={index} className="text-center">
                   <div className="flex items-center justify-center space-x-2">
                     <span className={`text-lg ${stat.color}`}>{stat.icon}</span>
                     <span className="font-bold text-gray-900">{stat.value}</span>
                   </div>
                   <p className="text-xs text-gray-600">{stat.label}</p>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Task Selection */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6">
              Choose Your AI
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent"> Analysis Tool</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Harness the power of advanced computer vision and machine learning. Select from our specialized tools designed for precision analysis across multiple domains.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {TASKS.map((task) => (
              <div
                key={task.id}
                onClick={() => selectTask(task)}
                className={`group cursor-pointer transition-all duration-500 transform hover:scale-105 ${
                  selectedTask?.id === task.id 
                    ? 'ring-4 ring-blue-400 ring-opacity-50 shadow-2xl scale-105' 
                    : 'hover:shadow-xl'
                }`}
              >
                <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-gray-200/50 hover:border-gray-300 transition-all duration-500 overflow-hidden">
                  {/* Background gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${task.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Category badge */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-semibold rounded-full">
                        {task.category}
                      </span>
                      {selectedTask?.id === task.id && (
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                      )}
                    </div>
                    
                    {/* Icon */}
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${task.gradient} flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-all duration-500 shadow-lg group-hover:shadow-xl`}>
                      <span className="text-3xl">{task.icon}</span>
                    </div>
                    
                    {/* Title and description */}
                    <h3 className="text-lg font-bold text-gray-900 mb-3 text-center group-hover:text-blue-900 transition-colors duration-300">
                      {task.name}
                    </h3>
                    <p className="text-sm text-gray-600 text-center leading-relaxed mb-4">
                      {task.description}
                    </p>
                    
                                         {/* Features */}
                     <div className="space-y-2">
                       {task.features.map((feature, index) => (
                         <div key={index} className="flex items-center space-x-2">
                           <span className="text-green-500">✅</span>
                           <span className="text-xs text-gray-600">{feature}</span>
                         </div>
                       ))}
                     </div>
                    
                    {/* Selection indicator */}
                    {selectedTask?.id === task.id && (
                      <div className="mt-4 flex justify-center">
                        <div className={`px-4 py-2 bg-gradient-to-r ${task.gradient} text-white text-xs font-semibold rounded-full shadow-lg`}>
                          ✨ Selected
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Analysis Interface */}
      {selectedTask && (
        <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="space-y-8">
            
            {/* Enhanced Task Header */}
            <div className="text-center">
              <div className={`inline-flex items-center space-x-4 px-8 py-4 rounded-2xl bg-gradient-to-r ${selectedTask.gradient} text-white mb-6 shadow-xl`}>
                <span className="text-2xl">{selectedTask.icon}</span>
                <div className="text-left">
                  <h2 className="text-xl lg:text-2xl font-bold">{selectedTask.name}</h2>
                  <p className="text-white/90 text-sm">{selectedTask.category}</p>
                </div>
              </div>
              <p className="text-gray-700 max-w-3xl mx-auto text-lg leading-relaxed">
                {selectedTask.description}
              </p>
            </div>
            
            {/* Upload Section */}
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 p-6 lg:p-8">
                             <div className="flex items-center justify-center mb-8">
                 <div className="flex items-center space-x-3">
                   <span className="text-2xl">📤</span>
                   <h3 className="text-2xl font-bold text-gray-900">Image Upload</h3>
                 </div>
               </div>
              
              <ImageUploadZone
                onFileSelect={handleFileSelect}
                preview={preview}
                file={file}
                selectedTask={selectedTask}
                isDragOver={isDragOver}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                loading={loading}
              />

              {/* Action Buttons */}
              {preview && (
                <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4 mt-8">
                  <button
                    onClick={analyzeImage}
                    disabled={loading}
                    className={`
                      flex items-center justify-center px-8 py-4 bg-gradient-to-r ${selectedTask.gradient} 
                      text-white font-bold rounded-2xl shadow-xl hover:shadow-2xl 
                      transition-all duration-500 transform hover:scale-105 
                      disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
                      focus:outline-none focus:ring-4 focus:ring-blue-300 focus:ring-opacity-50
                    `}
                  >
                                         {loading ? (
                       <>
                         <span className="mr-3 animate-spin">⚡</span>
                         Analyzing...
                       </>
                     ) : (
                       <>
                         <span className="mr-3">⚡</span>
                         Start Analysis
                         <span className="ml-3">✨</span>
                       </>
                     )}
                  </button>
                  
                                     <button
                     onClick={resetAnalysis}
                     disabled={loading}
                     className="flex items-center justify-center px-8 py-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
                   >
                     <span className="mr-3">📤</span>
                     Upload New Image
                   </button>
                </div>
              )}

              {/* Enhanced Error Display */}
              {error && (
                <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-pink-50 border border-red-200 rounded-2xl">
                                     <div className="flex items-start space-x-4">
                     <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                       <span className="text-red-500">⚠️</span>
                     </div>
                    <div className="flex-1">
                      <h4 className="text-red-800 font-semibold mb-2">
                        {networkError ? 'Connection Issue' : 'Analysis Error'}
                      </h4>
                      <p className="text-red-700 text-sm leading-relaxed">{error}</p>
                      {networkError && (
                        <button
                          onClick={analyzeImage}
                          className="mt-3 text-sm text-red-600 hover:text-red-800 font-medium underline transition-colors duration-200"
                        >
                          Retry Analysis
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Results Section */}
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border border-gray-200/50 p-6 lg:p-8">
                             <div className="flex items-center justify-center mb-8">
                 <div className="flex items-center space-x-3">
                   <span className="text-2xl">🧠</span>
                   <h3 className="text-2xl font-bold text-gray-900">Analysis Results</h3>
                 </div>
               </div>
              
              {loading && <AnalysisLoader selectedTask={selectedTask} />}

              {analysis && (
                <div className="space-y-8">
                  {/* Results Header */}
                  <div className="text-center">
                                         <div className="inline-flex items-center space-x-3 px-6 py-3 bg-green-50 border border-green-200 rounded-2xl mb-6">
                       <span className="text-green-600">✅</span>
                       <span className="text-green-800 font-semibold">Analysis Complete</span>
                     </div>
                    
                                         {/* Analysis metadata */}
                     <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                       <div className="flex items-center space-x-2">
                         <span>🕐</span>
                         <span>Analyzed at {new Date(analysis.timestamp).toLocaleTimeString()}</span>
                       </div>
                       {analysis.confidence && (
                         <div className="flex items-center space-x-2">
                           <span>⭐</span>
                           <span>Confidence: {((analysis.confidence) * 100).toFixed(1)}%</span>
                         </div>
                       )}
                       {analysis.processingTime && (
                         <div className="flex items-center space-x-2">
                           <span>⏱️</span>
                           <span>Processed in {analysis.processingTime}</span>
                         </div>
                       )}
                     </div>
                  </div>

                  {/* Analysis Content */}
                  <div className="bg-gradient-to-br from-gray-50 via-white to-blue-50 border border-gray-200 rounded-2xl p-8 lg:p-10">
                    <div 
                      className="prose prose-lg max-w-none text-gray-800 leading-relaxed"
                                             dangerouslySetInnerHTML={{ 
                         __html: (() => {
                           try {
                             let cleanedText = analysis.analysis || analysis
                             
                             // Handle different response formats
                             if (typeof cleanedText === 'object') {
                               // If it's a JSON object, stringify it nicely
                               cleanedText = JSON.stringify(cleanedText, null, 2)
                             }
                             
                             cleanedText = cleanedText.trim()
                             
                             // Special formatting for invoice extraction
                             if (analysis.taskType === 'invoice-extraction') {
                               return formatInvoiceData(cleanedText)
                             }
                             
                             // Special formatting for license plate extraction
                             if (analysis.taskType === 'number-plate-extraction') {
                               return formatLicensePlateData(cleanedText)
                             }
                             
                             // Process the text for display
                             return cleanedText
                               .replace(/\n\n/g, '<div class="mb-6"></div>')
                               .replace(/\n/g, '<br/>')
                               .replace(/\*\*(.*?)\*\*/g, '<h4 class="text-xl font-bold text-gray-900 mb-3 mt-6 first:mt-0">$1</h4>')
                               .replace(/• /g, '<div class="flex items-start space-x-3 mb-2"><div class="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div><span>')
                               .replace(/\n(?=<div class="flex items-start)/g, '</span>')
                               .replace(/$/, '</span>')
                               .replace(/<\/span><\/span>/g, '</span>')
                           } catch (err) {
                             console.error('Error processing analysis:', err)
                             return '<p class="text-gray-600">Analysis results are being processed...</p>'
                           }
                         })()
                       }}
                    />
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-col sm:flex-row justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                                         <button
                       onClick={resetAnalysis}
                       className={`
                         flex items-center justify-center px-8 py-4 bg-gradient-to-r ${selectedTask.gradient} 
                         text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl 
                         transition-all duration-500 transform hover:scale-105
                       `}
                     >
                       <span className="mr-3">📤</span>
                       Analyze Another Image
                     </button>
                     
                     <button
                       onClick={() => setSelectedTask(null)}
                       className="flex items-center justify-center px-8 py-4 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105"
                     >
                       <span className="mr-3">←</span>
                       Choose Different Tool
                     </button>
                  </div>
                </div>
              )}

              {!loading && !analysis && (
                <div className="text-center py-16 space-y-6">
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${selectedTask?.gradient} flex items-center justify-center mx-auto shadow-xl opacity-50`}>
                    <span className="text-3xl">{selectedTask?.icon}</span>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-2xl font-bold text-gray-900">Ready for Analysis</h4>
                    <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
                      Upload an image above to get started with {selectedTask?.name.toLowerCase()}. 
                      Our AI will provide detailed insights and actionable recommendations.
                    </p>
                  </div>
                  
                  {/* Features preview */}
                                     <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-8">
                     {selectedTask?.features.map((feature, index) => (
                       <div key={index} className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                         <span className="text-green-500 text-xl mx-auto mb-2 block text-center">✅</span>
                         <p className="text-sm font-medium text-gray-700">{feature}</p>
                       </div>
                     ))}
                   </div>
                </div>
              )}
            </div>
          </div>
        </main>
      )}

      {/* Enhanced Footer */}
      <footer className="relative mt-20 bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Brand section */}
            <div className="space-y-4">
                             <div className="flex items-center space-x-3">
                 <div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
                   <span className="text-white text-lg">🧠</span>
                 </div>
                 <h3 className="text-xl font-bold">AI Vision Hub</h3>
               </div>
              <p className="text-gray-300 leading-relaxed">
                Empowering businesses with cutting-edge AI vision technology. 
                Transform your images into actionable insights with unparalleled accuracy.
              </p>
                             <div className="flex space-x-4">
                 {STATS.slice(0, 2).map((stat, index) => (
                   <div key={index} className="text-center">
                     <div className="flex items-center space-x-2">
                       <span className="text-blue-400">{stat.icon}</span>
                       <span className="font-bold text-white">{stat.value}</span>
                     </div>
                     <p className="text-xs text-gray-400">{stat.label}</p>
                   </div>
                 ))}
               </div>
            </div>

            {/* Features */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Key Features</h4>
                             <ul className="space-y-3 text-gray-300">
                 <li className="flex items-center space-x-3">
                   <span className="text-green-400">✅</span>
                   <span>Real-time AI processing</span>
                 </li>
                 <li className="flex items-center space-x-3">
                   <span className="text-green-400">✅</span>
                   <span>99%+ accuracy rates</span>
                 </li>
                 <li className="flex items-center space-x-3">
                   <span className="text-green-400">✅</span>
                   <span>Multi-format support</span>
                 </li>
                 <li className="flex items-center space-x-3">
                   <span className="text-green-400">✅</span>
                   <span>Enterprise-grade security</span>
                 </li>
               </ul>
            </div>

            {/* Technology */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold">Powered By</h4>
                             <div className="grid grid-cols-2 gap-3">
                 <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                   <span className="text-2xl mb-2 block text-blue-400">🧠</span>
                   <p className="text-sm font-medium">Deep Learning</p>
                 </div>
                 <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                   <span className="text-2xl mb-2 block text-yellow-400">⚡</span>
                   <p className="text-sm font-medium">GPU Acceleration</p>
                 </div>
                 <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                   <span className="text-2xl mb-2 block text-green-400">🛡️</span>
                   <p className="text-sm font-medium">Secure Processing</p>
                 </div>
                 <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                   <span className="text-2xl mb-2 block text-purple-400">🌍</span>
                   <p className="text-sm font-medium">Cloud Scale</p>
                 </div>
               </div>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 AI Vision Hub. Built with React, powered by advanced AI models.
              <span className="mx-2">•</span>
              <span className="text-blue-400">Enterprise-ready solutions</span>
            </p>
          </div>
        </div>
      </footer>

      {/* SEO Meta tags would go in document head */}
      <div className="hidden">
        {/* SEO structured data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "AI Vision Hub",
            "description": "Professional AI-powered image analysis platform for agriculture, logistics, and document processing",
            "applicationCategory": "BusinessApplication",
            "operatingSystem": "Web Browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            }
          })}
        </script>
      </div>
    </div>
  )
}

// Wrap the App component with ErrorBoundary
function AppWithErrorBoundary() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  )
}

export default AppWithErrorBoundary
