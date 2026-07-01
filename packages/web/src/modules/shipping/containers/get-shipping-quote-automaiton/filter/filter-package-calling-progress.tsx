import classNames from "classnames";
import { PACKAGE_CALL_AUTO_PRORESS_STATUS } from "core-model";
import { ShippingQuoteAutomationsContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface Iprops {
    context: any
}

export const FilterTollForItemWaitingPick = observer(({ context }: Iprops) => {
    const { filter, onRefresh } = useContext(context) as ShippingQuoteAutomationsContextType
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });

    const dataCallStatus = [
        {
            id: PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IS_TAKING,
            name: t("is_taking"),
        },
        {
            id: PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IN_WAITING,
            name: t("is_waiting"),
        },
        {
            id: PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FINISHED,
            name: t("complete"),
        },
        {
            id: PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FAIL,
            name: t("fail"),
        },
        {
            id: PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_CANCEL,
            name: t("cancel_button"),
        },
    ]

    const onSelectStatus = (item) => {
        if (filter.status?.includes(item.id)) {
            filter.status = filter.status.filter(x => x != item.id);
        } else {
            filter.status = [...filter.status || [], item.id]
        }
        onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row items-center space-x-2'>
                    {dataCallStatus.map((item, index) => (
                        <button
                            key={index}
                            className={classNames(
                                'flex items-center justify-center py-1 px-[10px] rounded-full',
                                { 'bg-gray-100 ': !filter.status?.includes(item.id) },
                                { 'bg-blue-50 ': filter.status?.includes(item.id) }
                            )}
                            onClick={() => {
                                onSelectStatus(item)
                            }}
                        >
                            <span
                                className={classNames(
                                    'text-lmd text-blue-600',
                                    { 'text-gray-500': !filter.status?.includes(item.id) },
                                    { 'text-blue-600 font-medium': filter.status?.includes(item.id) }
                                )}
                            >
                                {item.name}
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
})


