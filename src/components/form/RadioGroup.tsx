import type { ChangeEventHandler } from 'react'

export type RadioOption = {
  label: string
  value: string
}

type RadioGroupProps = {
  name: string
  legend: string
  options: RadioOption[]
  defaultValue?: string
  onChange?: ChangeEventHandler<HTMLInputElement>
}

const RadioGroup = ({ name, legend, options, defaultValue, onChange }: RadioGroupProps) => (
  <fieldset className="relative flex flex-col p-0 text-[#1d2226]">
    <legend className="relative inline-flex h-[15px] items-center whitespace-nowrap font-['Rubik'] text-[13px] font-normal leading-[15px] text-[#1d2226] opacity-100 after:ml-[2px] after:inline-block after:text-[13px] after:leading-[15px] after:text-[#ff3b3b] after:content-['*']">
      {legend}
    </legend>
    <div className="mt-[10px] flex items-center gap-4">
      {options.map((option) => (
        <label
          key={option.value}
          className="inline-flex items-center gap-2 font-['Rubik'] text-[14px] font-normal leading-[17px] text-[#1d2226]"
        >
          <input
            type="radio"
            name={name}
            value={option.value}
            defaultChecked={defaultValue === option.value}
            onChange={onChange}
            className="peer sr-only"
          />
          <span className="relative inline-flex h-[22px] w-[22px] items-center justify-center rounded-full border border-[#b1b1b1] transition peer-checked:border-[#6c25ff] peer-checked:[&>span]:bg-[#6c25ff] peer-checked:[&>span]:opacity-100 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[rgba(108,37,255,0.35)]">
            <span className="inline-block h-[12px] w-[12px] rounded-full bg-transparent opacity-0 transition" />
          </span>
          <span className="inline-block w-[23px] text-left opacity-100">{option.label}</span>
        </label>
      ))}
    </div>
  </fieldset>
)

export default RadioGroup
