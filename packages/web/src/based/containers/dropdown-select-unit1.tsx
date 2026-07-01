import { Dropdown } from "antd";
import { cacheService } from "core-service";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface Iprop {
    value?: string
    className?: string
    onSelect?: (value: any) => void
    disabled?: boolean
}


export const DropdownSelectUnits1 = ({ className, onSelect, value, disabled }: Iprop) => {
    const [t, i18n, ready] = useTranslation("common");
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
        if (value) setUnitName(value)
        else setUnitName('')
    }, [value])

    return (
        <div className={className}>
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement="bottomLeft"
                trigger={['click']}
                dropdownRender={()=><UnitItem onChnageUnit={onChangeUnit} />}
                open={isActiveDropdonw}
            >
                <button
                    onClick={() => setActiveDropdonw(true)}
                    autoFocus={isActiveDropdonw}
                    onBlur={onBlurChange}
                >
                    <span>{uniName || t("select_unit")}</span>
                    <IconBase icon="arrowdown" size={"14px"} />
                </button>
            </Dropdown>
        </div>
    )
}

interface IUnitProp {
    onChnageUnit: (unit: any) => void
}

export const UnitItem = ({ onChnageUnit }: IUnitProp) => {
    const counting_units = cacheService.counting_units
    return (
        <div className="w-[120px] h-[128px] overflow-auto overflow-y-auto  flex flex-col shadow-lg rounded-md border-t-[1px]  bg-white ">
            {counting_units.map((item, i) => (
                <button onClick={() => onChnageUnit(item)} className="border-b-[1px] hover:bg-blue-50 h-[32px] text-md text-left px-3 py-1.5" key={i}>{item.name}</button>
            ))}
        </div>
    )
}