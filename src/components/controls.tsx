import type { ComponentProps, ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function TextField({
  id,
  label,
  value,
  onChange,
  hint,
  type = "text",
  inputMode,
  min,
  max,
  step,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
  type?: string;
  inputMode?: ComponentProps<"input">["inputMode"];
  min?: number;
  max?: number;
  step?: string;
}) {
  return (
    <div className="field">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type={type} inputMode={inputMode} min={min} max={max} step={step} value={value} onChange={(event) => onChange(event.target.value)} />
      {hint ? <span className="muted">{hint}</span> : null}
    </div>
  );
}

export function AreaField({ id, label, value, onChange, hint }: { id: string; label: string; value: string; onChange: (value: string) => void; hint?: string }) {
  return (
    <div className="field">
      <Label htmlFor={id}>{label}</Label>
      <Textarea id={id} value={value} onChange={(event) => onChange(event.target.value)} />
      {hint ? <span className="muted">{hint}</span> : null}
    </div>
  );
}

export function SelectField({ id, label, value, onChange, options }: { id: string; label: string; value: string; onChange: (value: string) => void; options: { value: string; label: string }[] }) {
  return (
    <div className="field">
      <Label htmlFor={id}>{label}</Label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </div>
  );
}

export function GoButton({ children, className = "", ...props }: ComponentProps<typeof Button>) {
  return (
    <Button type="button" className={`go h-auto ${className}`} {...props}>
      {children}
    </Button>
  );
}

export function QuietButton({ children, ...props }: ComponentProps<typeof Button>) {
  return (
    <Button type="button" variant="outline" className="ghost h-auto" {...props}>
      {children}
    </Button>
  );
}

export function DownloadLink({ href, filename, children }: { href: string; filename: string; children: ReactNode }) {
  return (
    <Button asChild className="go h-auto">
      <a href={href} download={filename}>{children}</a>
    </Button>
  );
}

export function FilePicker({
  label,
  accept,
  multiple = false,
  onFiles,
  testId = "file",
}: {
  label: string;
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  testId?: string;
}) {
  return (
    <div>
      <button type="button" className="file-btn" onClick={(event) => (event.currentTarget.nextElementSibling as HTMLInputElement | null)?.click()}>
        {label}
      </button>
      <input
        className="file-input"
        data-testid={testId}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={(event) => {
          const files = [...(event.target.files ?? [])];
          event.target.value = "";
          if (files.length) onFiles(files);
        }}
      />
    </div>
  );
}
