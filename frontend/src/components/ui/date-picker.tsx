import * as React from "react"
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { Button } from "./button"
import { Input } from "./input"
import { cn } from "@/lib/utils"

export interface DatePickerProps {
  value?: Date
  onChange?: (date: Date) => void
  placeholder?: string
  className?: string
}

const DatePicker = React.forwardRef<HTMLInputElement, DatePickerProps>(
  ({ value, onChange, placeholder = "Select date", className }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const date = new Date(e.target.value)
      if (!isNaN(date.getTime())) {
        onChange?.(date)
      }
    }

    return (
      <div className={cn("relative", className)}>
        <div className="flex items-center">
          <Input
            ref={ref}
            type="date"
            value={value ? format(value, "yyyy-MM-dd") : ""}
            onChange={handleChange}
            placeholder={placeholder}
            className="pr-10"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-0 h-8 w-8"
            onClick={() => setIsOpen(!isOpen)}
          >
            <CalendarIcon className="size-4" />
          </Button>
        </div>
      </div>
    )
  }
)
DatePicker.displayName = "DatePicker"

export { DatePicker }