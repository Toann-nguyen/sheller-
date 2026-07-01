import { useEffect, useState } from "react";
import { IconBase } from "./icon-base";

interface IProps {
    className?: string | undefined;
    onChange?: (value?:string) => void;
    placeholder?: string;
    value?: string;
}

export function InputBox({ placeholder, className, value, onChange }: IProps) {
    const [str, setStr] = useState<string>();

    useEffect(() => {
        setStr(value);
    }, [value])

    const onChangeValue = (value) => {
        setStr(value);
        onChange && onChange(value)
    }

    const onClear = () => {
        setStr("");
        onChange && onChange("")
    }

    return (
        <div className={"group "+ className} >
            <div className={"border border-gray-100 px-3 max-w-[414px] h-9 flex group-focus-within:border-blue-600 items-center rounded " }>
                <input className="w-full text-md bg-transparent outline-none border-0"
                    placeholder={placeholder || "Nhập..."}
                    onChange={(e) => onChangeValue(e.target.value)}
                    value={str}
                />
                {str && str.length > 0 &&
                    <button onClick={onClear}>
                        <IconBase icon="close-outline" size={'16px'} />
                    </button>
                }
            </div>
        </div>
    );
}