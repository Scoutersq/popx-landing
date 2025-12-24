import type { InputHTMLAttributes } from 'react'
import { classNames } from '../../lib/classNames'

type FloatingLabelInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  withAsterisk?: boolean
  labelClassName?: string
  containerClassName?: string
}

const FloatingLabelInput = ({
  label,
  withAsterisk,
  className,
  labelClassName,
  placeholder,
  containerClassName,
  required = false,
  ...props
}: FloatingLabelInputProps) => (
  <label className={classNames('relative block text-sm font-normal text-[#1d2226]', containerClassName)}>
    <input
      {...props}
      required={required}
      placeholder={placeholder}
      className={classNames(
        'peer h-12 w-full rounded-[6px] border border-[#cbcbcb] bg-[#f7f8f9] px-[18px] text-base text-[#1d2226] placeholder:text-[rgba(29,34,38,0.45)] transition focus:border-[#6c25ff] focus:outline-none focus:ring-4 focus:ring-[rgba(108,37,255,0.15)]',
        className,
      )}
    />
    <span
      className={classNames(
        "pointer-events-none absolute left-[18px] -top-2.5 inline-flex h-[17px] items-center whitespace-nowrap rounded bg-[#f7f8f9] px-[6px] text-left text-[13px] font-medium leading-[15px] text-[#6c25ff] opacity-100 peer-focus:text-[#6c25ff] peer-disabled:text-[rgba(108,37,255,0.5)] font-['Rubik']",
        labelClassName,
        withAsterisk ? "after:ml-[1px] after:text-[#ff3b3b] after:content-['*']" : undefined,
      )}
    >
      {label}
    </span>
  </label>
)

export default FloatingLabelInput
