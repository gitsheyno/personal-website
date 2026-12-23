import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const controlStyles =
  "min-h-12 w-full rounded-none border border-site-white/35 bg-site-navy px-3.5 py-3 text-base text-site-white transition-colors placeholder:text-site-white/45 hover:border-site-white/60 focus:border-site-white focus:outline-none focus:ring-2 focus:ring-site-red/40";

interface FieldShellProps {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}

function FieldShell({ id, label, required, children }: FieldShellProps) {
  return (
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className="mb-2 text-sm font-medium text-site-white"
      >
        {label} {required && <span className="text-[#d6b678]" aria-hidden="true">*</span>}
      </label>
      {children}
    </div>
  );
}

interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  id: string;
  label: string;
}

export function InputField({
  id,
  label,
  required,
  className,
  ...props
}: InputFieldProps) {
  return (
    <FieldShell id={id} label={label} required={required}>
      <input
        id={id}
        name={id}
        required={required}
        className={cn(controlStyles, className)}
        {...props}
      />
    </FieldShell>
  );
}

interface TextareaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
  id: string;
  label: string;
}

export function TextareaField({
  id,
  label,
  required,
  className,
  ...props
}: TextareaFieldProps) {
  return (
    <FieldShell id={id} label={label} required={required}>
      <textarea
        id={id}
        name={id}
        required={required}
        className={cn(controlStyles, "resize-none", className)}
        {...props}
      />
    </FieldShell>
  );
}
