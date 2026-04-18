"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Pill, Plus, Calendar, Clock } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function MedicinesPage() {
  const medicines = [
    { id: 1, name: "Amoxicillin", dose: "500mg", schedule: "Twice a day", currentStreak: 12 },
    { id: 2, name: "Vitamin D3", dose: "1000 IU", schedule: "Once a day (Morning)", currentStreak: 45 },
    { id: 3, name: "Paracetamol", dose: "500mg", schedule: "As needed", currentStreak: 0 },
  ];

  return (
    <div className="flex-1 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Medicine Tracker</h2>
          <p className="text-muted-foreground mt-2">Track and manage your current medical intake.</p>
        </div>
        
        <Dialog>
          <DialogTrigger render={<Button className="bg-blue-600 hover:bg-blue-700" />}>
            <Plus className="mr-2 h-4 w-4" />
            Add Medicine
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Medicine</DialogTitle>
              <DialogDescription>
                Enter the details of your new medication. We'll set up reminders automatically.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Medicine Name</Label>
                <Input id="name" placeholder="e.g. Amoxicillin" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="dosage">Dosage</Label>
                <Input id="dosage" placeholder="e.g. 500mg" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="timing">Timing</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timing" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="morning">Morning</SelectItem>
                    <SelectItem value="twice">Twice a Day</SelectItem>
                    <SelectItem value="night">Night</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="submit" className="bg-blue-600">Save changes</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {medicines.map((med) => (
          <Card key={med.id} className="relative overflow-hidden group border-slate-200 dark:border-slate-800">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <Pill size={20} />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{med.name}</CardTitle>
                    <CardDescription className="font-medium text-slate-800 dark:text-slate-300 mt-1">{med.dose}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center text-sm text-slate-500">
                  <Clock className="mr-2 h-4 w-4" /> {med.schedule}
                </div>
                {med.currentStreak > 0 && (
                  <div className="flex items-center text-sm text-slate-500">
                    <Calendar className="mr-2 h-4 w-4" /> {med.currentStreak} day streak! 🔥
                  </div>
                )}
                <div className="pt-4 flex gap-2">
                  <Button variant="outline" className="w-full text-green-600 border-green-200 hover:bg-green-50 dark:border-green-900/50 dark:hover:bg-green-900/20">Mark Taken</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
