import { Dropdown } from "antd";
import { NOTIFICATION_STATUS } from "core-model";
import { useNotificationContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";

interface IProps {
    disabled?: boolean
    onSelect: (type?: NOTIFICATION_STATUS) => void
}
export const FilterNotifyByStatus = observer(({ disabled, onSelect }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [t, i18n, ready] = useTranslation("notification");
    const { dataSelect, setDataSelect } = useNotificationContext();

    const onSelectItem = (item) => {
        onSelect(item)
    }

    const dataDropdown = [
        {
            id: NOTIFICATION_STATUS.READ,
            name: t("readed_noti")
        },
        {
            id: NOTIFICATION_STATUS.UNREAD,
            name: t("unread_noti")
        },
    ]

    const renderDropdown = () => {
        return (
            <div className="bg-white py-2 shadow-md rounded-md" >
                {
                    dataDropdown.map((item) => {
                        return (
                            <div
                                key={item.id}
                                className="hover:bg-blue-50 cursor-pointer p-2"
                                onClick={() => {
                                    onSelectItem(item.id)
                                    setActiveDropdonw(false)
                                }}
                            >
                                {item.name}
                            </div>
                        )
                    })
                }
            </div >
        )
    }


    return <div className="relative  flex-col flex text-start">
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
            <div className='hover:bg-gray-200 flex flex-row items-center cursor-pointer border-r border-gray-200 pr-2'>
                <CheckBox
                    size="xs"
                    disabled
                    checked={dataSelect.length > 0 ? true : false}
                />
                <IconBase size={16} icon='arrowdown' />
            </div>
        </Dropdown>
    </div>

})