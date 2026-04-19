"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Bot, X, Send, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"

export function AIWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hi John! I am your CareTrack AI assistant. Do you need help identifying your medicines or reviewing your schedule?' }
  ])
  const [inputBox, setInputBox] = useState("")

  const handleSend = () => {
    if (!inputBox.trim()) return
    const userMsg = inputBox
    setMessages(prev => [...prev, { role: 'user', content: userMsg }])
    setInputBox("")
    
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: `I analyzed your question: "${userMsg}". Looking at your chart, you should take Paracetamol after your lunch today, to avoid acidity.` }])
    }, 1000)
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="mb-4 origin-bottom-right"
          >
            <Card className="w-80 sm:w-96 shadow-2xl border-white/20 glass-panel overflow-hidden flex flex-col h-[500px]">
              <CardHeader className="bg-gradient-to-r from-blue-600/90 to-cyan-500/90 text-white rounded-t-xl shrink-0 p-4 relative">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute top-2 right-2 text-white hover:bg-white/20"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-yellow-300" />
                  CareTrack AI Assistant
                </CardTitle>
              </CardHeader>
              
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((msg, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: msg.role === 'ai' ? -10 : 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={i} 
                    className={`flex ${msg.role === 'ai' ? 'justify-start' : 'justify-end'}`}
                  >
                    <div className={`
                      max-w-[80%] rounded-2xl p-3 text-sm shadow-sm
                      ${msg.role === 'ai' 
                        ? 'bg-white dark:bg-slate-800 border dark:border-slate-700 text-slate-800 dark:text-slate-100 rounded-tl-sm' 
                        : 'bg-blue-600 text-white rounded-tr-sm'}
                    `}>
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
              </CardContent>

              <CardFooter className="p-3 bg-slate-50 dark:bg-slate-900/50 border-t mt-auto shrink-0">
                <form 
                  onSubmit={(e) => { e.preventDefault(); handleSend() }}
                  className="flex w-full items-center space-x-2"
                >
                  <Input 
                    placeholder="Ask about your prescribed medicines..." 
                    value={inputBox}
                    onChange={(e) => setInputBox(e.target.value)}
                    className="flex-1 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-inner" 
                  />
                  <Button type="submit" size="icon" className="shrink-0 bg-blue-600 hover:bg-blue-700 transition-transform active:scale-95">
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(true)}
          className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 shadow-xl flex items-center justify-center text-white relative group overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 rounded-full scale-0 group-hover:scale-100 transition-transform" />
          <Bot className="h-8 w-8 relative z-10" />
          <span className="absolute top-0 right-0 h-4 w-4 rounded-full bg-red-500 border-2 border-white dark:border-slate-950 animate-pulse" />
        </motion.button>
      )}
    </div>
  )
}
