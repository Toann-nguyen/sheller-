
import { Dropdown } from "antd";
import classNames from "classnames";
import { LeadLevelStatus } from "core-model";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface IProps {
    disabled?: boolean
    levelId?: number
    data: LeadLevelStatus[]
    onSelect?: (item: LeadLevelStatus) => void;

}
export const SelectLevelStatus = observer(({ disabled, levelId, onSelect, data }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [t, i18n, ready] = useTranslation('general-setting');
    const [levelSelect, setLevelSelect] = useState<LeadLevelStatus>()

    const levels = useMemo(() => {
        let newDataMaping = JSON.parse(JSON.stringify(data))
        if (newDataMaping && newDataMaping.length > 0) {
            return newDataMaping.sort((a, b) => a.sort_order! - b.sort_order!)
        }
        return newDataMaping
    }, [data])

    useEffect(() => {
        if (levelId) {
            let level = levels?.find(el => el.id == levelId)
            setLevelSelect(level)
        }
    }, [levelId])

    const onSelectItem = (item?: any) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false)
    }

    const checkHasChild = (item: LeadLevelStatus) => {
        let isParrent = !item.lead_level_parent_id  ? true : false
        let hasChild = data?.find(el => el.lead_level_parent_id == item.id)
        if(!isParrent) {
            onSelectItem(item)
        }
        if(isParrent) {
            if(!hasChild) {
                onSelectItem(item)
            }
            if(hasChild) {
                return
        }
        }
    }

    const renderDropdown = () => {
        return (
            <div className="flex flex-col  bg-white shadow-md min-w-[240px] h-[200px] overflow-y-auto ">
                {levels.map((item, index) => (
                    <div
                        key={index}
                        className={classNames("hover:bg-blue-50 p-2 cursor-pointer",
                            { "bg-gray-50": item.id == levelId },
                            { "pl-10": !!item.lead_level_parent_id }
                        )}
                        onClick={() => {
                            checkHasChild(item)
                        }}
                    >
                        {item.short_name} - {item.name}
                    </div>
                ))}
            </div>
        )
    }


    return (
        <div className="relative  flex-col flex text-start">
            <Dropdown
                disabled={disabled}
                overlayStyle={{ zIndex: 99999 }}
                placement='bottomRight'
                trigger={['click']}
                dropdownRender={() => renderDropdown()}
                open={isActiveDropdonw}
                onOpenChange={(value) => {
                    setActiveDropdonw(value)
                }}
            >
                <button
                    onClick={() => { }}
                    className="flex flex-row space-x-2 items-center"
                >
                    <span>{levelSelect?.short_name}</span>
                    <IconBase icon="arrowdown" size={"16px"} color={Colors.gray[700]} />
                </button>
            </Dropdown>
        </div>
    )
})