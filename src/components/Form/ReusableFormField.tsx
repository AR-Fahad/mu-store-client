/* eslint-disable @typescript-eslint/no-explicit-any */
// ReusableFormField.tsx
import React, { useState } from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import type { Control } from "react-hook-form";
import { Button } from "../ui/button";
import { EyeIcon, EyeOffIcon } from "lucide-react";

type ReusableFormFieldProps = {
  control: Control<any>; // Use any or a specific form schema type
  name: string;
  label: string;
  placeholder: string;
  required?: boolean;
  type?: string; // Optional type for password, email, etc.
  isPassword?: boolean;
};

const ReusableFormField: React.FC<ReusableFormFieldProps> = ({
  control,
  name,
  label,
  placeholder,
  required,
  type = "text",
  isPassword = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const inputType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <div className="relative">
            <FormControl>
              <Input
                required={required}
                type={inputType}
                placeholder={placeholder}
                {...field}
              />
            </FormControl>
            {isPassword && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <EyeOffIcon className="h-4 w-4" />
                ) : (
                  <EyeIcon className="h-4 w-4" />
                )}
              </Button>
            )}
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default ReusableFormField;
