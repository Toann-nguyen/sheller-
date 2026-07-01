import { useEffect, useState } from "react"

interface Iprops {
    className?: string,
    placeholder?: string
    onChange?: (value?: string) => void
    onBlur?: (value?: string) => void
    autofocus?: boolean
    value: string
}

export const InputCustomer = (({ className, placeholder, onChange, onBlur, autofocus, value }: Iprops) => {
    const [str, setStr] = useState<string>("");

    const onBlurChange = (e) => {
        if (onBlur) {
            onBlur(e.target.value)
        }
    }

    const onChangeText = (value) => {
        setStr(value)
        if (onChange) {
            onChange(value)
        }
    }

    useEffect(() => {
        console.log('value', value)
        setStr(value)
    }, [value])

    return (
        <input
            value={str}
            placeholder={placeholder}
            className={className}
            onChange={(e) => onChangeText(e.target.value)}
            onBlur={(e) => onBlurChange(e)}
            autoFocus={autofocus}
        />
    )
})