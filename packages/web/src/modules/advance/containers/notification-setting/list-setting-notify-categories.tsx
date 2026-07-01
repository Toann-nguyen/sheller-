import { Spin } from 'antd'
import classNames from 'classnames'
import { NOTIFICATION_EVENT_TYPE } from 'core-model'
import { useNotificationSettingContext } from 'core-modules'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CollapseExtend, IconBase } from 'web-components'
import { AtionGroupApply } from '../../components/nnotification-setting/action-group-apply'

export const ListSettingNotifyCategories = () => {
    const { cateagories, loading } = useNotificationSettingContext()
    const [activeTypes, setActiveTypes] = useState<NOTIFICATION_EVENT_TYPE[]>([])
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "notification_setting" });

    const handleToggleColapes = (Type) => {
        let iteExit = activeTypes.includes(Type)
        if (iteExit) {
            setActiveTypes(activeTypes => activeTypes.filter(el => el != Type))
        }
        if (!iteExit) {
            setActiveTypes([...activeTypes, Type])
        }
    }

    const contentData = [
        {
            type: NOTIFICATION_EVENT_TYPE.TYPE_CONTACT,
            content: t("contact_customer")
        },
        {
            type: NOTIFICATION_EVENT_TYPE.TYPE_CONTACT_CARE,
            content: t("sales_customer_service")
        },
        {
            type: NOTIFICATION_EVENT_TYPE.TYPE_PACKAGE,
            content: t("package")
        },
        {
            type: NOTIFICATION_EVENT_TYPE.TYPE_PRODUCT,
            content: t("warehouse_product")
        },
        {
            type: NOTIFICATION_EVENT_TYPE.TYPE_ORDER,
            content: t("order")
        },
    ]

    return (
        <div className='w-full h-full flex flex-col border-t border-gray-100 overflow-y-auto' style={{ minHeight: 0 }}>
            {!loading && cateagories.length > 0 && cateagories.map((item, index) => (
                <div className='w-full border-b border-gray-100' key={index}>
                    <div
                        onClick={() => handleToggleColapes(item.type)}
                        className={classNames("flex flex-row justify-between cursor-pointer hover:bg-blue-50 p-3 text-md font-medium",
                            { "bg-gray-50": activeTypes.includes(item.type!) }

                        )}>
                        <span>{contentData.find((el) => el.type == item.type)?.content}</span>
                        {activeTypes.includes(item.type!) ?
                            <IconBase icon='arrowup' size={16} />
                            :
                            <IconBase icon='arrowdown' size={16} />
                        }
                    </div>
                    <CollapseExtend isOpen={activeTypes.includes(item.type!)}>
                        <div className='flex flex-col w-full'>
                            <div className='w-full flex flex-row border border-gray-100 p-2 text-gray-500 text-xs'>
                                <div className='flex-1 '>
                                    <span>{t("action")}</span>
                                </div>
                                <div className='flex-[2] flex flex-row'>
                                    <div className='w-1/3'>
                                        <span>{t("recipient")}</span>
                                    </div>
                                    <div className='w-2/3'>
                                        <span>{t("notification_template")}</span>
                                    </div>
                                </div>
                            </div>
                            {item.actionGroup?.map((item, index) => (
                                <AtionGroupApply item={item} key={index} />
                            ))}
                        </div>
                    </CollapseExtend>
                </div>
            ))}
            {
                loading &&
                <div className='w-full h-full flex flex-row justify-center items-center p-3'>
                    <Spin />
                </div>
            }
        </div>
    )
}
