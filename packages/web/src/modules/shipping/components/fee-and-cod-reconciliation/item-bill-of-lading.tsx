import { currencyFormat } from 'core-common';
import { ACTION_RECONCILIATION_TYPE, TransportForControllDetailModel } from 'core-model';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
interface IProps {
    item: TransportForControllDetailModel;
}
export const ItemBillOfLading = ({ item }: IProps) => {
    const [t] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });

    return (
        <div className=' flex flex-row p-3 w-full items-center border-b border-gray-100 hover:bg-gray-50' >
            <div className='flex flex-col space-y-2 flex-1'>
                <span className='text-gray-500 text-lxs'>{t("bill_of_lading")}</span>
                <div className='flex flex-row space-x-2'>
                    <span className='font-medium text-llg'>{item?.tracking_code}</span>
                    <IconBase icon='infor-outline' size={16} color={Colors.blue[600]} />
                </div>
                <div className='flex flex-row space-x-2 items-center'>
                    <span className='font-medium text-llg text-white bg-blue-600 rounded-full p-1.5'>{"TK"}</span>
                    <span className='text-blue-600 text-lmd'>#{item?.order_info?.code}</span>
                </div>
            </div>
            <div className='flex flex-col space-y-2 flex-1'>
                <span className='text-gray-500 text-lxs'>{t("controlling_bill")}</span>
                <span className='text-lmd font-medium'>{item?.controlling_bill_code}</span>
            </div>
            <div className='flex flex-col space-y-2 flex-1'>
                <span className='text-gray-500 text-lxs'>{t("value_total")}</span>
                <span className='text-lmd font-medium'>{currencyFormat(item?.order_info?.value_total)}</span>
            </div>
            <div className='flex flex-col space-y-2 flex-1'>
                <span className='text-gray-500 text-lxs'>{t("shipping_fee")}</span>
                <span className='text-lmd font-medium'>{currencyFormat(item?.ship_vendor_fee)}</span>
            </div>
            <div className='flex flex-col flex-1'>
                {(item.check_packing_status == ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_NEED_TO_EXCHANGE || item.check_packing_status == null) &&
                    <span className='text-lmd font-medium'>{t("wait_review")}</span>
                }
                {item.check_packing_status == ACTION_RECONCILIATION_TYPE.CHECK_PACKING_STATUS_JOINT &&
                    <span className='text-lmd font-medium'>{t("checked")}</span>
                }
            </div>
        </div>
    );
};
