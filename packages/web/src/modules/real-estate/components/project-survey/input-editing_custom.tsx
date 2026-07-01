import { observer } from "mobx-react";
import React from "react";

interface IProps {
  value?: number
  onChange?: (value: any) => void;
  isDisable?: boolean;
  label?: string | React.ReactNode;
  className?: string
}

export const InputEditingCustom = observer((props: IProps) => {
  return <div className="w-full flex items-center gap-1 text-lmd text-gray-700">
    <input
      placeholder="0"
      className={`h-5 text-end outline-none text-md
          ${props.isDisable ? 'border-0 bg-transparent' : 'border-b border-gray-100 focus:border-b focus:border-blue-600'}
          ${props.className}`} // Kết hợp className từ props
      disabled={props.isDisable}
      value={props.value || 0}
      onChange={(e) => props.onChange && props.onChange(Number(e.target.value))}
    />
    <div>
      {props?.label}
    </div>
  </div>
})
