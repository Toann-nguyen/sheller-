import { useEffect, useState } from "react";
import { IconBase } from "./icon-base";

interface IProps {
    className?: string | undefined;
    onChange?: (value) => void;
    placeholder?: string;
    value?: string;
}

export function Search({ placeholder, className, value, onChange }: IProps) {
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
        <div className="group">
            <div className={"border border-gray-100 px-3 max-w-[414px] h-9 flex group-focus-within:border-blue-600 items-center rounded " + className}>
                <IconBase icon="search-outline" size={"16px"} />
                <input className="w-full text-md ml-2 bg-transparent outline-none border-0"
                    placeholder={placeholder || "Tìm kiếm"}
                    onChange={(e) => onChangeValue(e.target.value)}
                    value={str}
                />
                <div className="flex space-x-3">
                    {str && str.length > 0 &&
                        <button onClick={onClear}>
                            <IconBase icon="close-outline" size={'16px'} />
                        </button>
                    }
                    <button>
                        <IconBase icon="adjustment-outline" size={'16px'} />
                    </button>
                </div>
            </div>
        </div>
    );
}