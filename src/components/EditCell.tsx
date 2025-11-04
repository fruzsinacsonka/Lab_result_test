import { useEffect, useRef, useState } from "react";
import { Input } from "@/components/ui/input";

interface Props {
  initialvalue: string;
  onSave: (newValue: string) => void;
  onCancel: () => void;
}

export default function EditCell({ initialvalue, onSave, onCancel }: Props) {
  const [value, setValue] = useState(initialvalue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSave(value.trim());
    }
    if (e.key === "Escape") {
      e.preventDefault();
      onCancel();
    }
  };

  return (
    <Input
      ref={inputRef}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onKeyDown={handleKeyDown}
      placeholder="Press Enter to save"
      className="text-sm w-full min-w-[200px]"
    />
  );
}
