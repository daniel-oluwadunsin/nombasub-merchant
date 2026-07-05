"use client";

import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { RiEyeLine, RiEyeOffLine, RiLockPasswordLine } from "react-icons/ri";
import { Input } from "@/components/ui/input";

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label?: string;
  error?: string;
};

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ label = "Password", error, ...props }, ref) => {
    const [visible, setVisible] = useState(false);

    return (
      <div className="relative">
        <Input
          ref={ref}
          label={label}
          type={visible ? "text" : "password"}
          error={error}
          icon={<RiLockPasswordLine className="size-5" aria-hidden />}
          className="pr-11"
          {...props}
        />
        <button
          type="button"
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible((value) => !value)}
          className="absolute right-3 top-[35px] grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-muted hover:text-yellow-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300 dark:hover:text-yellow-200"
        >
          {visible ? <RiEyeOffLine className="size-5" /> : <RiEyeLine className="size-5" />}
        </button>
      </div>
    );
  },
);

PasswordInput.displayName = "PasswordInput";
