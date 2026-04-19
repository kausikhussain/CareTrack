"use client"

import { useState, useCallback } from "react"
import { useDropzone } from "react-dropzone"
import { motion, AnimatePresence } from "framer-motion"
import { UploadCloud, FileType, CheckCircle2, ScanLine, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export default function SmartUploadPage() {
  const router = useRouter()
  const [file, setFile] = useState<File | null>(null)
  const [scanning, setScanning] = useState(false)
  const [scanProgress, setScanProgress] = useState(0)
  const [extractedData, setExtractedData] = useState<any>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0])
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'image/*': [], 'application/pdf': [] },
    maxFiles: 1 
  })

  const simulateOCR = () => {
    setScanning(true)
    let progress = 0
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5
      if (progress > 100) progress = 100
      setScanProgress(progress)
      
      if (progress === 100) {
        clearInterval(interval)
        setTimeout(() => {
          setScanning(false)
          setExtractedData([
            { id: 1, name: 'Lisinopril', dosage: '10mg', freq: 'Once daily' },
            { id: 2, name: 'Atorvastatin', dosage: '20mg', freq: 'At bedtime' },
          ])
          toast.success("Prescription successfully digitized!")
        }, 800)
      }
    }, 400)
  }

  const handleSave = () => {
    toast.success("Medicines added to your tracker automatically.")
    router.push('/dashboard/medicines')
  }

  return (
    <div className="flex-1 space-y-8 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between relative z-10">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 pb-1">
            Smart Scan Upload
          </h2>
          <p className="text-muted-foreground mt-1 text-lg">AI-powered prescription OCR engine.</p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2 relative z-10">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
          <Card className="glass-panel overflow-hidden h-full">
            <CardHeader>
              <CardTitle>Drop Prescription Here</CardTitle>
              <CardDescription>We support Images and PDFs.</CardDescription>
            </CardHeader>
            <CardContent>
              {!file ? (
                <div 
                  {...getRootProps()} 
                  className={`
                    border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300
                    ${isDragActive ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20' : 'border-slate-300 dark:border-slate-700 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50'}
                  `}
                >
                  <input {...getInputProps()} />
                  <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}>
                    <UploadCloud className="mx-auto h-16 w-16 text-slate-400 mb-4" />
                  </motion.div>
                  <p className="text-lg font-medium">Drag & drop your document</p>
                  <p className="text-sm text-slate-500 mt-2 text-balance">Ensure the medication names and dosages are clearly visible.</p>
                </div>
              ) : (
                <div className="relative border rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900 aspect-[3/4] flex flex-col items-center justify-center p-6 text-center">
                   <FileType className="h-24 w-24 text-blue-500 mb-4" />
                   <p className="font-semibold text-lg max-w-full truncate px-4">{file.name}</p>
                   <p className="text-sm text-slate-500 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>

                   {scanning && (
                     <div className="absolute inset-0 z-20">
                       <motion.div 
                         className="w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent shadow-[0_0_15px_rgba(59,130,246,0.8)]"
                         animate={{ top: ['0%', '100%', '0%'] }}
                         transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
                         style={{ position: 'absolute' }}
                       />
                       <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-3/4 max-w-xs">
                          <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                            <motion.div 
                              className="h-full bg-blue-600" 
                              style={{ width: `${scanProgress}%` }}
                              initial={{ width: 0 }}
                              animate={{ width: `${scanProgress}%` }}
                            />
                          </div>
                          <p className="text-xs font-mono mt-2 text-blue-600 dark:text-blue-400 drop-shadow-md">
                            Analyzing text nodes... {scanProgress}%
                          </p>
                       </div>
                     </div>
                   )}
                   
                   {!scanning && !extractedData && (
                     <Button onClick={simulateOCR} className="mt-8 bg-black hover:bg-slate-800 text-white dark:bg-white dark:text-black dark:hover:bg-slate-200 shadow-xl group">
                       <ScanLine className="mr-2 h-4 w-4 group-hover:animate-pulse" />
                       Run Smart Scan
                     </Button>
                   )}
                   
                   {!scanning && extractedData && (
                     <div className="absolute inset-0 bg-green-500/10 backdrop-blur-sm flex items-center justify-center z-30">
                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="h-20 w-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 text-white">
                          <CheckCircle2 size={40} />
                        </motion.div>
                     </div>
                   )}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <Card className="glass-panel overflow-hidden h-full">
            <CardHeader>
              <CardTitle>Extracted Data</CardTitle>
              <CardDescription>AI automatically parses complex medical terminology.</CardDescription>
            </CardHeader>
            <CardContent>
              {!extractedData ? (
                <div className="h-64 flex items-center justify-center flex-col text-slate-400 dark:text-slate-600">
                  <ScanLine className="h-10 w-10 mb-4 opacity-50" />
                  <p>Awaiting document scan...</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <AnimatePresence>
                    {extractedData.map((item: any, i: number) => (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }} 
                        animate={{ opacity: 1, y: 0 }} 
                        transition={{ delay: i * 0.2 }}
                        key={item.id} 
                        className="p-4 rounded-xl bg-white dark:bg-slate-800 border shadow-sm relative overflow-hidden"
                      >
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500" />
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-bold text-lg text-blue-900 dark:text-blue-100">{item.name}</h4>
                            <p className="text-slate-500 text-sm mt-1">{item.freq}</p>
                          </div>
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 font-bold rounded-lg text-sm">
                            {item.dosage}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                    <Button onClick={handleSave} className="w-full h-12 text-md shadow-lg group bg-blue-600 hover:bg-blue-700">
                      Sync to CareTrack
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </motion.div>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
