
import { Dropdown, MenuProps } from 'antd';
import { ShippingQuotesContext, ShippingQuotesContextType, useManagementShippingQuotesContext } from 'core-modules';
import { SHIPPING_SERVICE_TYPE } from 'core-server';
import { observer } from 'mobx-react';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonIcon, IconBase } from 'web-components';
interface IProps {
    label?: string
}
export const ListScrollToolbar = observer(({ label }: IProps) => {
    const { indexPage, pageSize, setPageSize, onRefresh, filter, total, onNext, onPrev, data, dataSelect, setDataSelect, onDelete } = useContext(
        ShippingQuotesContext
    ) as ShippingQuotesContextType
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const [shippingType, setShippingType] = useState(SHIPPING_SERVICE_TYPE.NORMAL)
    const { dataShippingQuotes } = useManagementShippingQuotesContext()

    let pageSizeTemp = pageSize * indexPage;
    if (pageSize * indexPage >= total) {
        pageSizeTemp = total;
    }
    let showIndexTemp = 1;
    if (indexPage > 1) {
        showIndexTemp = indexPage * pageSize - pageSize;
    }

    const handleMenuClick: MenuProps['onClick'] = async (e) => {
        if (e.key == "1") {
            setShippingType(Number(e.key))
            // filter.service_type = SHIPPING_SERVICE_TYPE.NORMAL
            dataShippingQuotes.service_type = SHIPPING_SERVICE_TYPE.NORMAL
            onRefresh()
        }
        if (e.key == "2") {
            setShippingType(Number(e.key))
            // filter.service_type = SHIPPING_SERVICE_TYPE.EXPRESS
            dataShippingQuotes.service_type = SHIPPING_SERVICE_TYPE.EXPRESS
            onRefresh()
        }
    };

    const selectProductOpt: MenuProps['items'] = [
        {
            label: t("normal_shipping"),
            key: SHIPPING_SERVICE_TYPE.NORMAL,
        },
        {
            label: t("express_shipping"),
            key: SHIPPING_SERVICE_TYPE.EXPRESS,
        },
    ];


    return (
        <div className='h-[32px] w-full flex-none px-3 flex justify-between items-center bg-gray-50 border-b border-gray-100'>
            <div className='flex flex-row space-x-1'>
                <Dropdown
                    className='cursor-pointer'
                    trigger={["click"]}
                    menu={{
                        items: selectProductOpt,
                        onClick: handleMenuClick,
                    }}>
                    <div className='px-1 flex flex-row items-center space-x-2'>
                        {
                            shippingType == SHIPPING_SERVICE_TYPE.NORMAL &&
                            <span className='text-xs'>{t("normal_shipping")}</span>
                        }
                        {
                            shippingType == SHIPPING_SERVICE_TYPE.EXPRESS &&
                            <span className='text-xs'>{t("express_shipping")}</span>
                        }
                        <IconBase icon='arrowdown' size={12} />
                    </div>
                </Dropdown>
            </div>

            <div className='flex flex-row items-center'>
                <span className='text-xs mr-2 text-gray-800'>
                    {showIndexTemp}-{pageSizeTemp} {t('of')} {total} {label ? label : ''}
                </span>
                <ButtonIcon icon='arrowleft' onClick={onPrev} size='xs' className='bg-gray-50'
                    disabled={indexPage === 1}
                />
                <ButtonIcon icon='arrowright' onClick={onNext} size='xs' className='bg-gray-50'
                    disabled={pageSize * indexPage >= total}
                />
            </div>

        </div>
    );
});
