import { useEffect, useState } from "react";
import { IconBase } from "./icon-base";

interface IProps {
    className?: string | undefined;
    onChange?: (value?: string) => void;
    placeholder?: string;
    value?: string;
    leftIcon?: string;
    autoFocus?: boolean;
}

export function InputBox({ autoFocus, placeholder, className, value, onChange, leftIcon }: IProps) {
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
        <div className={"group " + className} >
            <div className={"border border-gray-100 px-3 max-w-[414px] h-9 flex group-focus-within:border-blue-600 items-center rounded"}>
                {leftIcon &&
                    <span className="mr-2">   <IconBase icon={leftIcon} size={'16px'} /></span>
                }
                <input className="w-full text-md bg-transparent outline-none border-0"
                    placeholder={placeholder}
                    onChange={(e) => onChangeValue(e.target.value)}
                    value={str}
                    autoFocus={autoFocus}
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