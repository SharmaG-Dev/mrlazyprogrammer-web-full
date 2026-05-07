// components/GlobalInput.tsx

import clsx from "clsx";
import React, { ChangeEvent, FormEvent } from "react";

interface GlobalInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  outerClasName?: string;
  leftIconClassName?: string;
  rightIconClassName?: string;
  inputClassName?: string;
  onInput?: (e: FormEvent<HTMLInputElement>) => void;
  type?: string;
  name?: string;
  value?: string | number;
  placeholder?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string | null;
}

const Input: React.FC<GlobalInputProps> = ({
  label,
  outerClasName,
  leftIconClassName,
  rightIconClassName,
  inputClassName,
  type,
  name,
  value,
  placeholder,
  onChange,
  onInput,
  leftIcon,
  rightIcon,
  error,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
          {label}
        </label>
      )}
      <div className={clsx("relative", outerClasName)}>
        {leftIcon && (
          <div
            className={clsx("absolute inset-y-0 left-0 flex items-center pl-3", leftIconClassName)}
          >
            {leftIcon}
          </div>
        )}
        <input
          type={type}
          name={name}
          value={value}
          onInput={onInput}
          onChange={onChange}
          {...props}
          placeholder={placeholder}
          className={clsx(
            "w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-gray-900 dark:text-white",
            leftIcon && "pl-10",
            rightIcon && "pr-10",
            inputClassName,
          )}
        />
        {rightIcon && (
          <div
            className={clsx(
              "absolute inset-y-0 right-0 flex items-center pr-3",
              rightIconClassName,
            )}
          >
            {rightIcon}
          </div>
        )}
      </div>
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default Input;
