import { SHIPPING_INTERGRATE } from 'core-model';
import { ShippingAccountContextType, useCreateShippingAccountContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { ButtonBase, CheckBox, Toast } from 'web-components';
import { ListShippingPartner } from './list-shipping-partner.';
import { SetUpPickingPoint } from './setup-picking-point';
interface IProps {
    context: any;
}

export const CreateShippingAccountContainer = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping');
    const { onRefresh, itemUpdate } = useContext(props.context) as ShippingAccountContextType;
    const { data, onClear, onSubmit, onUpdate, ValidateToSend } = useCreateShippingAccountContext()

    const onClose = () => {
        onClear()
        onRefresh()
    }

    const onSubmitData = async () => {
        try {
            let pass = await ValidateToSend()
            if (pass) {
                showLoading()
                let res = await onSubmit();
                if (res.status) {
                    Toast(t('create_success'), 'success')
                    onClose()
                } else {
                    Toast(res.message ? res.message : t("error_add_new_ship_vendor_account"), 'error')
                }
                hideLoading()
            }
        } catch (error) {
            console.log(error)
        }
    };

    const onUpdateData = async () => {
        try {
            let pass = await ValidateToSend()
            if (pass) {
                showLoading()
                let res = await onUpdate();
                if (res.status) {
                    Toast(t('update_success'), 'success')
                    onClose()
                } else {
                    Toast(res.message ? res.message : t("error_update_ship_vendor_account"), 'error')
                }
                hideLoading()
            }
        } catch (error) {
            console.log(error)
        }
    };

    return (
        <div className='flex flex-col h-auto w-full'>
            <div className='flex-none h-[48px] px-3 py-[14px] w-full border-b-[1px] border-gray-100'>
                <span className='text-llg font-medium text-black'>
                    {itemUpdate ? t('header_update') : t('create_new_shipping')}
                </span>
            </div>
            <div className='flex flex-row items-start justify-between h-full w-full p-3 space-x-6'>
                <div className='flex flex-col w-3/5'>
                    <ListShippingPartner context={props.context} />
                    {data.errorSelectShippingPartner && <span className='pl-8 font-normal text-lsm text-red-300'>{t(data.errorSelectShippingPartner)}</span>}
                    <div className='flex flex-col mb-3'>
                        <div className='flex flex-row items-center space-x-2 mb-3'>
                            <div className='w-6 h-6 rounded-full flex-none text-lmd  bg-blue-300'>
                                <div className='flex items-center justify-center text-white font-medium w-full h-full'>
                                    2
                                </div>
                            </div>
                            <span className='text-llg font-medium text-black'>{t('create_lable_2')}</span>
                        </div>
                        <div className='flex flex-col space-y-[6px] w-full h-full pl-8'>
                            {data.shipping_partner_select?.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED && (
                                <>
                                    <div className='flex flex-row items-start space-x-2'>
                                        <div className='flex-none w-[70px] text-right text-black '>{t('account')}:</div>
                                        <div className='flex flex-col w-full '>
                                            <input
                                                value={data.accountName}
                                                onChange={(e) => {
                                                    data.accountName = e.target.value
                                                }}
                                                placeholder={t('account_placeholder') || ''}
                                                className='focus:outline-none focus:ring-2 w-full focus:ring-transparent border-b-[1px] border-gray-100 hover:none'
                                            />
                                            {data.errorAccountName && <span className=' font-normal text-lsm text-red-300'>{t(data.errorAccountName)}</span>}
                                        </div>
                                    </div>
                                    <div className='flex flex-row items-start space-x-2'>
                                        <div className='flex-none w-[70px] text-right text-black '>{t('token')}:</div>
                                        <div className='flex flex-col w-full '>
                                            <input
                                                value={data.token}
                                                onChange={(e) => {
                                                    data.token = e.target.value
                                                }}
                                                placeholder={t('token_placeholder') || ''}
                                                className='focus:outline-none focus:ring-2 w-full focus:ring-transparent  border-b-[1px] border-gray-100  hover:none'
                                            />
                                            {data.errorToken && <span className=' font-normal text-lsm text-red-300'>{t(data.errorToken)}</span>}
                                        </div>
                                    </div>
                                    <div className='flex flex-row items-start space-x-2'>
                                        <div className='flex-none w-[70px] text-right text-black '>
                                            {t('shop_name')}:
                                        </div>
                                        <div className='flex w-full flex-col '>
                                            <input
                                                value={data.shopName}
                                                onChange={(e) => {
                                                    data.shopName = e.target.value
                                                }}
                                                placeholder={t('shop_name_placeholder') || ''}
                                                className='focus:outline-none focus:ring-2 w-full focus:ring-transparent  border-b-[1px] border-gray-100  hover:none'
                                            />
                                            {data.errorShopName && <span className=' font-normal text-lsm text-red-300'>{t(data.errorShopName)}</span>}
                                        </div>
                                    </div>
                                </>
                            )}
                            {data.shipping_partner_select?.is_integrated == SHIPPING_INTERGRATE.NOT_INTERGRATED && (
                                <div className='flex flex-row items-start space-x-2'>
                                    <div className='flex-none w-[90px] text-right text-black '>{t('phone_number')}:</div>
                                    <div className='flex w-full flex-col'>
                                        <input
                                            value={data.phone_number}
                                            onChange={(e) => {
                                                data.phone_number = e.target.value;
                                            }}
                                            placeholder={t('phone_number_placeholder') || ''}
                                            className='focus:outline-none focus:ring-2 w-full focus:ring-transparent  border-b-[1px] border-gray-100  hover:none'
                                        />
                                        {data.errorPhoneNumber && <span className=' font-normal text-lsm text-red-300'>{t(data.errorPhoneNumber)}</span>}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div className='flex flex-col mb-3'>
                        <div className='flex flex-row items-center space-x-2 mb-3'>
                            <div className='w-6 h-6 rounded-full flex-none text-lmd  bg-blue-300'>
                                <div className='flex items-center justify-center text-white font-medium w-full h-full'>
                                    3
                                </div>
                            </div>
                            <span className='text-llg font-medium text-black'>{t('create_lable_3')}</span>
                        </div>
                        <div className='flex flex-col w-full'>
                            <div className='flex flex-col pl-8 '>
                                <div className='flex flex-row space-x-10'>
                                    <div className='flex flex-row items-center'>
                                        <div className=' w-6 flex-none'>
                                            <div className='h-6 flex justify-center items-center'>
                                                <CheckBox
                                                    checked={!!data.service?.includes('cod')}
                                                    onChange={() => {
                                                        if (data.service?.includes("cod")) {
                                                            data.service = data.service?.filter(el => el != "cod");
                                                        } else {
                                                            data.service = [...data.service || [], "cod"]
                                                        }
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <span className='text-black'>{t('service_cod')}</span>
                                    </div>
                                    <div className='flex flex-row items-center'>
                                        <div className=' w-6 flex-none'>
                                            <div className='h-6 flex justify-center items-center'>
                                                <CheckBox
                                                    checked={!!data.service?.includes('dvvc')}
                                                    onChange={() => {
                                                        if (data.service?.includes("dvvc")) {
                                                            data.service = data.service?.filter(el => el != "dvvc");
                                                        } else {
                                                            data.service = [...data.service || [], "dvvc"]
                                                        }
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <span className='text-black'>{t('service_dvvc')}</span>
                                    </div>
                                </div>
                                {data.errorService && <span className=' font-normal text-lsm text-red-300'>{t(data.errorService)}</span>}
                            </div>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col w-2/5'>
                    <div className='flex flex-col mb-3'>
                        <div className='flex flex-row items-center space-x-2 mb-3'>
                            <div className='w-6 h-6 rounded-full flex-none text-lmd  bg-blue-300'>
                                <div className='flex items-center justify-center text-white font-medium w-full h-full'>
                                    4
                                </div>
                            </div>
                            <span className='text-llg font-medium text-black'>{t('create_lable_4')}</span>
                        </div>
                        <div className='w-full pl-8'>
                            <SetUpPickingPoint />
                            {data.errorSetUpPickingPoint && <span className=' font-normal text-lsm text-red-300'>{t(data.errorSetUpPickingPoint)}</span>}
                        </div>
                    </div>
                    <div className='flex flex-col mb-3'>
                        <div className='flex flex-row items-center space-x-2 mb-3'>
                            <div className='w-6 h-6 rounded-full flex-none text-lmd  bg-blue-300'>
                                <div className='flex items-center justify-center text-white font-medium w-full h-full'>
                                    5
                                </div>
                            </div>
                            <span className='text-llg font-medium text-black'>{t('create_lable_5')}</span>
                        </div>
                        <div className='flex-none h-[63px] pl-8'>
                            <div className='flex w-full h-full border-[1px]'>
                                <textarea
                                    placeholder={t('note_placeholder') || ''}
                                    style={{ border: '1px' }}
                                    value={data.note}
                                    onChange={(e) => {
                                        data.note = e.target.value
                                    }}
                                    className='w-full h-full pl-3 pt-[10px] outline-none text-md boder-[1px] border-gray-100'
                                ></textarea>
                            </div>
                            {data.errorNote && <span className=' font-normal text-lsm text-red-300'>{t(data.errorNote)}</span>}
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex-none h-[52px] border-t-[1px] border-b-[1px] border-gray-100 w-full'>
                <div className='flex flex-row h-full w-full items-center justify-end px-3 space-x-1'>
                    <ButtonBase
                        iconLeft='none-outline'
                        size='small'
                        label={t('button_cancel') || ''}
                        onClick={() => onClose()}
                    />
                    <ButtonBase
                        onClick={() => {
                            if (itemUpdate) {
                                onUpdateData()
                            } else {
                                console.log("click")
                                onSubmitData()
                            }
                        }}
                        template='ActionBlue'
                        iconLeft='delivery-outline'
                        size='small'
                        label={(itemUpdate ? t('edit_shipping') : t('create_new_shipping')) || ''}
                    />
                </div>
            </div>
        </div>
    );
});
