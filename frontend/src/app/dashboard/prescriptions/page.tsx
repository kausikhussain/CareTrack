"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FilePlus, ExternalLink, Download } from "lucide-react"

export default function PrescriptionsPage() {
  const prescriptions = [
    { id: 1, doctor: "Dr. Smith (Cardiologist)", date: "Oct 01, 2026", status: "Active", items: 2 },
    { id: 2, doctor: "Dr. Adams (General)", date: "Sep 15, 2026", status: "Active", items: 1 },
    { id: 3, doctor: "Dr. Smith (Cardiologist)", date: "Jan 10, 2026", status: "Expired", items: 3 },
  ];

  return (
    <div className="flex-1 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Prescriptions</h2>
          <p className="text-muted-foreground mt-2">Manage and view all your digital prescriptions.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <FilePlus className="mr-2 h-4 w-4" />
          Upload New
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {prescriptions.map((px) => (
          <Card key={px.id} className="relative overflow-hidden hover:shadow-lg transition-shadow">
            <div className={`absolute top-0 left-0 w-1 h-full ${px.status === 'Active' ? 'bg-green-500' : 'bg-slate-300'}`}></div>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{px.doctor}</CardTitle>
                  <CardDescription className="mt-1">{px.date}</CardDescription>
                </div>
                <div className={`px-2 py-1 rounded text-xs font-semibold ${px.status === 'Active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'}`}>
                  {px.status}
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center text-sm text-slate-600 dark:text-slate-400 mb-6">
                Contains {px.items} prescribed medicines
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="w-full">
                  <ExternalLink className="mr-2 h-4 w-4" /> View
                </Button>
                <Button variant="secondary" size="sm" className="w-full">
                  <Download className="mr-2 h-4 w-4" /> Download
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
