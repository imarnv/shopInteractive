"use client"

import { Button } from "@/components/ui/button"

interface PreferenceStepProps {
  step: string
  options: string[]
  onSelect: (value: string) => void
  isLoading?: boolean
}

export default function PreferenceStep({ step, options, onSelect, isLoading }: PreferenceStepProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-3">
      {options.map((option) => (
        <Button
          key={option}
          variant="outline"
          size="sm"
          onClick={() => onSelect(option)}
          disabled={isLoading}
          className="text-left justify-start text-xs hover:bg-accent/50"
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
