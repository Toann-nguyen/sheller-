import { Dropdown } from "antd";
import { useEffect, useState } from "react";
import { IconBase } from "web-components";

interface Iprop {
    data: { id: number, name: string }[]
    value?: string
    id?: number
    className?: string
    onSelect?: (value: any) => void
    disabled?: boolean
}


export const DropdownMesurementUnit = ({ className, onSelect, id, value, data, disabled }: Iprop) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [uniName, setUnitName] = useState<string>()
    const onBlurChange = () => {
        setTimeout(() => {
            setActiveDropdonw(false)
        }, 300)
    }
    const onChangeUnit = (item) => {
        setUnitName(item.name)
        onSelect && onSelect(item)
    }

    useEffect(() => {
        // console.log('value',value)
        if (value) {
            setUnitName(value)
        }
        if (id) {
            let massUnitFound = data.find(el => el.id == id)
            setUnitName(massUnitFound?.name)
        }
    }, [value, id])

    return (
        <div className={`${className}`}>
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement="bottomLeft"
                trigger={['click']}
                dropdownRender={()=><UnitItem onChnageUnit={onChangeUnit} data={data} />}
                open={isActiveDropdonw}
            >
                <button
                    onClick={() => setActiveDropdonw(true)}
                    autoFocus={isActiveDropdonw}
                    onBlur={onBlurChange}
                >
                    <span>{uniName}</span>
                    <IconBase icon="arrowdown" size={"14px"} />
                </button>
            </Dropdown>
        </div>
    )
}

interface IUnitProp {
    data: { id: number, name: string }[]
    onChnageUnit: (unit: any) => void
}

const UnitItem = ({ onChnageUnit, data }: IUnitProp) => {
    return (
        <div className="w-[120px] h-[128px] overflow-auto overflow-y-auto  flex flex-col shadow-lg rounded-md border-t-[1px]  bg-white ">
            {data.map((item, i) => (
                <button onClick={() => onChnageUnit(item)} className="border-b-[1px] hover:bg-blue-50 h-[32px] text-md text-left px-3 py-1.5" key={i}>{item.name}</button>
            ))}
        </div>
    )
}