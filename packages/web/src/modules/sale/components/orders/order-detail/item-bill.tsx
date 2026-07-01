
import classNames from 'classnames';
import { CURRENCY_MONEY } from 'core-assets';
import { GroupCodeKey, PermissionShortKey, checkPermission, currencyFormat } from 'core-common';
import { IBill } from 'core-server';
import { observer } from "mobx-react";
import moment from "moment";
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { BillDetailModal } from 'src/modules/sale/containers/modal-bill-detail/bill-detail-modal';
import { Colors } from 'web-assets';
import { CheckBox, IconBase } from 'web-components';
interface IProps {
    item: IBill;
}
export const ItemBill = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation("payment", { keyPrefix: 'item_bill' });
    const modalBillRef = useRef<any>();
    return (
        <div
            className={classNames("border-dashed border p-2", {})}
        >
            <button onClick={() => {
                modalBillRef.current.open();
            }}
                disabled={!checkPermission(GroupCodeKey.bill)?.find(x => x === PermissionShortKey.detail)}
                className='flex flex-row w-full space-x-3 items-center'
            >
                {checkPermission(GroupCodeKey.bill)?.find(x => x === PermissionShortKey.detail) && item.status === 1 &&
                    <CheckBox checked={item?.isSelect}
                        onChange={(value, e) => {
                            item.isSelect = !item?.isSelect;
                            e.stopPropagation();
                        }}
                    />
                }

                <div className='flex flex-col justify-center items-center'>
                    <IconBase icon="bill-outline" size={24} />
                    <span className='text-xs'>{moment(item.payment_date_by_acc || item.payment_date).format('DD/MM/YYYY')}</span>
                    {moment(item.payment_date_by_acc || item.payment_date).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY') &&
                        <span className='text-xs'>({t("today")})</span>
                    }
                </div>
                <div className='flex flex-row justify-between w-full'>
                    <div className='flex flex-col w-full items-start'>
                        <span className='font-medium'>{item.code}</span>
                        <span style={{ color: item.status === 1 ? Colors.orange[400] : item.status === 3 ? Colors.red[400] : Colors.blue[400] }}>{item.status === 2 ? item.confirmation_status_title : item.status_title}</span>
                        <div className='flex flex-row justify-between items-center w-full'>
                            <span className='text-xs'>{item.title}</span>

                        </div>
                    </div>
                    <div className='flex flex-none flex-col items-end'>
                        <span className='font-medium'>{currencyFormat(item.amount)} {CURRENCY_MONEY.VND}</span>
                        {item.real_amount > 0 &&
                            <span className='font-medium'> {t("real_amount")}: {currencyFormat(Number(item.real_amount))} {CURRENCY_MONEY.VND}</span>
                        }
                    </div>
                </div>
            </button >
            <BillDetailModal ref={modalBillRef} bill={item} />
        </div >
    );
})

