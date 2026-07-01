import { LoadingOutlined } from '@ant-design/icons';
import { Dropdown, MenuProps, Spin } from 'antd';
import { PACKAGE_CALL_AUTO_PRORESS_STATUS, ShippingSheduleModel } from 'core-model';
import { useShippingSheduleContext } from 'core-modules';
import { ShippingAPI } from 'core-server';
import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { hideLoading, showLoading } from 'web-common';
import { IconBase, ImageView, Toast } from 'web-components';

interface Iprops {
    item: ShippingSheduleModel | any
}

export const ItemPackageInfor = observer(({ item }: Iprops) => {
    const { onRefresh } = useShippingSheduleContext()
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });

    const menus: MenuProps['items'] = [
        {
            key: 'cancel_button',
            label: t('cancel_button'),
            disabled: [PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FINISHED, PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FAIL, PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_CANCEL].includes(Number(item.status)),
        },
        {
            key: 'call_again',
            label: t('call_again'),
            disabled: false
        },
    ];

    const onCancel = async () => {
        try {
            let resApi = await ShippingAPI.cancelShippingSchedule(item.id)
            showLoading()
            if (resApi.Status) {
                Toast(resApi.Message || "", 'success')
                onRefresh()
            } else {
                Toast(resApi.Message || "", 'error')
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }
    const onCallAgain = async () => {
        try {
            let params = {
                status: PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IS_TAKING
            }
            showLoading()
            let resApi = await ShippingAPI.retryCallShippingSchedule(item.id, params)
            if (resApi.Status) {
                Toast(resApi.Message || "", 'success')
                onRefresh()
            } else {
                Toast(resApi.Message || "", 'error')
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }

    const onSelectType = (type, itemObj) => {
        if (type == "cancel_button") {
            onCancel()
        }
        if (type == "call_again") {
            onCallAgain()
        }
    }

    return (
        <div className="w-full flex flex-row border-b border-gray-100 group">
            <div className='flex-1 flex-col px-3 py-2'>
                <div className='flex flex-row space-x-1 items-center'>
                    <span className='text-lmd font-medium'>{item.package_code}</span>
                </div>
                <div className='flex flex-col'>
                    <div className='flex flex-row space-x-2 items-center'>
                        <IconBase icon='product-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-xs text-gray-500 break-all block'>{item.template_name}, {Number(item.long)}x{(Number(item.width))}x{Number(item.height)}</span>
                    </div>
                    <div className='flex flex-row space-x-2 items-center'>
                        <IconBase icon='scales-outline' size={12} color={Colors.gray[500]} />
                        <span className='text-xs text-gray-500'>{item.weight} g</span>
                    </div>
                </div>
            </div>
            <div className='flex-1 flex flex-row items-center justify-left gap-2'>
                {item.ship_vendor_info?.image_ids && item.ship_vendor_info?.image_ids.length > 0 ?
                    <ImageView
                        id={item.ship_vendor_info?.image_ids[0]}
                        className='object-containt w-[120px] h-[40px]'
                    />
                    :
                    null
                }
                <span>{item.ship_vendor_info?.name}</span>
            </div>
            <div className='flex-1 flex flex-col px-3 py-2 items-start'>
                <>
                    {item.status == PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IS_TAKING && <div className='flex-1 flex flex-col space-y-1 justify-center items-center'>
                        <div className='flex flex-row items-center space-x-2 bg-orange-50 rounded-lg py-1 px-2.5'>
                            <Spin indicator={<LoadingOutlined className='text-lmd text-orange-400' spin />} />
                            <span className='text-orange-400 text-lmd'>{t("is_taking")}</span>
                        </div>
                    </div>
                    }
                    {item.status == PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_IN_WAITING && <div className='flex-1 flex flex-col space-y-1 justify-center items-center'>
                        <div className='flex flex-row items-center bg-green-50 rounded-lg py-1 px-2.5 space-x-2'>
                            <Spin indicator={<LoadingOutlined className='text-lmd text-green-400' spin />} />
                            <span className='text-green-400 text-lmd'>{t("is_waiting")}</span>
                        </div>
                        <span className='text-lmd'>{moment(item.created_at).format("hh:mm DD/MM/YYYY")}</span>
                    </div>
                    }
                    {item.status == PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FINISHED && <div className='flex-1 flex flex-col space-y-1 justify-center items-center'>
                        <div className='flex flex-row space-y-1 justify-center items-center space-x-2 bg-blue-50 rounded-lg py-1 px-2.5'>
                            <span className='text-blue-600 text-lmd'>{t("complete")}</span>
                        </div>
                    </div>
                    }
                    {
                        item.status == PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_FAIL && <div className='flex-1 flex col space-y-1 justify-center items-center' >
                            <div className='flex flex-row space-y-1 justify-center items-center space-x-2 bg-red-50 rounded-lg py-1 px-2.5'>
                                <span className='text-red-400 text-lmd'>{t("fail")}</span>
                            </div>
                        </div >
                    }
                    {
                        item.status == PACKAGE_CALL_AUTO_PRORESS_STATUS.STATUS_CANCEL && < div className='flex-1 flex space-y-1 justify-center items-center' >
                            <div className='flex flex-row items-center space-x-2 bg-gray-50 rounded-lg py-1 px-2.5'>
                                <span className='text-gray-600 text-lmd'>{t("cancel_button")}</span>
                            </div>
                        </div >
                    }
                </>
                <div>{item.gateway_code}</div>
            </div>

            <div className='w-10 flex items-center'>
                <Dropdown
                    trigger={['click']}
                    menu={{
                        items: menus,
                        selectable: true,
                        onClick: ({ key }) => {
                            onSelectType(key, item);
                        }
                    }}
                >
                    <button className=''>
                        <IconBase icon='more-2' size={'12px'} />
                    </button>
                </Dropdown>
            </div>
        </div >
    )
})