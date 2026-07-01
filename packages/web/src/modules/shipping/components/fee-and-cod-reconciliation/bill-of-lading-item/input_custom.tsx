interface Iprops {
    type: "text" | "number"
    value: any
    onChange?: (value: any) => void
    className?: string
}

export const InputCustom = ({ type = "text", value, onChange, className }: Iprops) => {

    const checkNumber = (value) => {
        if (!isNaN(value)) {
            return Number(value)
        }
        return 0
    }

    const onChangeInput = (value) => {

        switch (type) {
            case "number":
                onChange && onChange(checkNumber(value))
                break;
            case "text":
                onChange && onChange(value)
                break;
            default:
                break;
        }
    }

    return (
        <input
            className={className}
            value={value}
            onChange={(e) => onChangeInput(e.target.value)}
        />
    )
}