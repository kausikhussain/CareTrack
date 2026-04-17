"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Activity, Clock, FilePlus, AlertCircle, CheckCircle2 } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
        <div className="flex items-center gap-2">
          <Button>
            <FilePlus className="mr-2 h-4 w-4" />
            Upload Prescription
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-blue-600 border-none text-white shadow-lg">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Next Dose</CardTitle>
            <Clock className="h-4 w-4 text-blue-200" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12:30 PM</div>
            <p className="text-xs text-blue-100 mt-1">Paracetamol 500mg (After lunch)</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Compliance Rate</CardTitle>
            <Activity className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">92%</div>
            <p className="text-xs text-slate-500 mt-1">+2% from last week</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Prescriptions</CardTitle>
            <FilePlus className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-slate-500 mt-1">2 expiring soon</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Next Follow-up</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Oct 14</div>
            <p className="text-xs text-slate-500 mt-1">Dr. Smith - General Checkup</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>
              You have 4 medicines to take today. 2 completed.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { time: "08:00 AM", name: "Amoxicillin", dose: "1 Pill", status: "taken" },
                { time: "08:30 AM", name: "Vitamin C", dose: "1 Tablet", status: "taken" },
                { time: "12:30 PM", name: "Paracetamol", dose: "1 Pill", status: "pending" },
                { time: "08:00 PM", name: "Amoxicillin", dose: "1 Pill", status: "pending" },
              ].map((med, i) => (
                <div key={i} className="flex items-center">
                  <div className={`h-9 w-9 rounded-full flex items-center justify-center mr-4 ${med.status === 'taken' ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800'}`}>
                    {med.status === 'taken' ? <CheckCircle2 className="h-5 w-5" /> : <Clock className="h-5 w-5" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none flex items-center gap-2">
                      {med.name}
                      {med.status === 'pending' && <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">Upcoming</span>}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{med.dose}</p>
                  </div>
                  <div className="text-sm font-medium">{med.time}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
            <CardDescription>
              Your latest uploaded health records
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Blood Test Results", date: "Sep 28, 2026", type: "PDF" },
                { name: "Dr. Smith Prescription", date: "Sep 15, 2026", type: "Image" },
                { name: "X-Ray Scan", date: "Aug 02, 2026", type: "Image" }
              ].map((doc, i) => (
                <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50 cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-blue-50 dark:bg-blue-900/20 text-blue-600 flex items-center justify-center">
                      <FilePlus className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{doc.name}</p>
                      <p className="text-xs text-slate-500">{doc.date}</p>
                    </div>
                  </div>
                  <div className="text-xs font-semibold text-slate-400">{doc.type}</div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-6">View All Records</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
