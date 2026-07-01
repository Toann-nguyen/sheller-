import { Dropdown } from "antd"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"

interface IProps {
    value?: string
    onChange?: (value: string) => void
    data?: any
}

export const DropdownSelectRoom = (props: IProps) => {
    const [itemSelect, setItemSelect] = useState<any>()
    const { t } = useTranslation('real_estate', { keyPrefix: 'detail' })

    let fakeData = [
        {
            key: "1",
            label: "Phòng 1"
        },
        {
            key: "2",
            label: "Phòng 1"
        },
        {
            key: "3",
            label: "Phòng 1"
        },
    ]

    const handleItemSelect = (item: any) => {
        setItemSelect(item)
        props.onChange && props.onChange(item)
    }

    return (
        <div className="min-w-[120px]">
            <Dropdown
                trigger={['click']}
                menu={{
                    items: fakeData as any,
                    selectable: true,
                    onClick: (item) => {
                        handleItemSelect(item)
                    }
                }}
            >
                {
                    props.value ?
                        <button className='w-full space-x-1 flex flex-row items-center'>
                            <span className='text-lmd'>
                                {fakeData?.find((x) => x.key == itemSelect?.key)?.label}
                            </span>
                        </button> :
                        <button className='w-full justify-between space-x-1 py-1 flex flex-row items-center border-b border-gray-100'>
                            <span className='text-lmd text-gray-500'>
                                {t("select_room")}
                            </span>
                            <IconBase icon="arrowdown" size={16} color={Colors.gray[500]} />
                        </button>
                }
            </Dropdown>
        </div>
    )
}
