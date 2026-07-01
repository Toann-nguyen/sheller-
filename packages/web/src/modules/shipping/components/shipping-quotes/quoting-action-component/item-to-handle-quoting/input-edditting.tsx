import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    className?: string | undefined;
    onChange?: (value?: string) => void;
    placeholder?: string;
    value?: string;
    autoFocus?: boolean;
    onBlur?: (value?: string) => void;
    isLink?: boolean;
    disabled?: boolean
    maxLength?: number;
    active?: boolean
}

export const InputEditing = forwardRef(({ active, autoFocus, placeholder, onBlur, className, value, onChange, disabled }: IProps, ref) => {
    const [str, setStr] = useState<string>();
    const [isActive, setActive] = useState<boolean>(false)
    const inputRef = useRef<HTMLInputElement>(null)
    const onBlurChange = (e) => {
        if (onChange)
            onChange(e.target.value)
        if (onBlur)
            onBlur(e.target.value)
        if (!active) {
            if (e.target.value != '') setActive(false)
            if (e.target.value == '') setActive(true)
        }

    }

    const onChangeText = (value) => {
        if (onChange)
            onChange(value)
        setActive(true)
    }

    const clearInput = () => {
        setStr('')
        if (onChange)
            onChange("")
    }

    useImperativeHandle(ref, () => ({
        clearInput
    }))

    useEffect(() => {
        if (autoFocus) {
            setActive(true)
            setTimeout(() => {
                inputRef.current?.focus();
            })
        }
    }, [autoFocus])

    useEffect(() => {
        if (active) {
            setActive(true)
        }
    }, [active])

    useEffect(() => {
        // console.log('value',value)
        if (value) setStr(value)
        else setStr('')
    }, [value])
    if (isActive || !str)
        return (
            <div className={`group w-full flex flex-row border-b-[1px] border-gray-100`}>
                <input
                    ref={inputRef}
                    value={str || ""}
                    placeholder={placeholder}
                    onBlur={onBlurChange}
                    onChange={(e) => {
                        onChangeText(e.target.value)
                        e.stopPropagation()
                    }}
                    autoComplete="off"
                    className={`focus:outline-none bg-transparent focus:ring-2 
                    focus:ring-transparent 
                    w-full  hover:none ` + className}
                    disabled={disabled}
                />
            </div>
        )
    else {
        return (
            <div className={`group2 flex flex-row items-center space-x-2 text-left text-md`}>
                <span className={" " + className} >{str}</span>
                {!disabled &&
                    <div>
                        <button
                            onClick={() => {
                                setActive(true)
                                setTimeout(() => {
                                    inputRef.current?.focus()
                                }, 200)
                            }}
                            className='group2-hover:visible group2-hover:text-baseGray-60 
                    group2-focus-within:visible invisible '
                        >
                            <IconBase icon='edit-outline' color={Colors.gray[800]} size={"16px"} />
                        </button>
                    </div>
                }
            </div >
        )
    }
})