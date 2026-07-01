import { SortType } from "core-modules"
import { useState } from "react"
import { ButtonIcon } from "web-components"

interface Iprops {
    onChange: (sortType: SortType) => void
}

export const ButtonSwitchFilter = ({
    onChange,
}: Iprops) => {

    const [sortType, setSortType] = useState<SortType | undefined>(undefined)
    const [icon, setIcon] = useState("arowupanddown-outline")

    const handleSort = (type) => {
        if (type == undefined) {
            setSortType("asc")
            onChange(type)
            setIcon("arrowup")
        }
        if (type == "asc") {
            setSortType("desc")
            onChange(type)
            setIcon("arrowdown")
        }
        if (type == "desc") {
            setSortType(undefined)
            // onChange(type)
            setIcon("arowupanddown-outline")
        }
    }

    return (
        <ButtonIcon
            onClick={() => handleSort(sortType)}
            icon={icon} size={"xs"} />
    )
}
