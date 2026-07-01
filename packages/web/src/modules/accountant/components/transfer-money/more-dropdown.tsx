import { Dropdown } from "antd";
import { TRANSFER_WITHDRAWAL_MONEY_STATUS, TransferWithdrawalMoneyModel } from "core-model";
import { TransferWithdrawalMoneyContextType, useCreateTransferWithdrawalMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { IconBase, Toast } from "web-components";

interface IProps {
    item: TransferWithdrawalMoneyModel;
    context: any;
}

export const MoreDropdown = observer(({ item, context }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const naviagate = useNavigate();
    const { setItemUpdate, setCreate, onRefresh } = useContext(context) as TransferWithdrawalMoneyContextType;
    const { handleUpdateStatusTransferMoney } = useCreateTransferWithdrawalMoneyContext();

    const handleUpdateStatus = async (itemm, status: number) => {
        if (itemm.status === TRANSFER_WITHDRAWAL_MONEY_STATUS.NOT_TRANSFER) {
            const resApi = await handleUpdateStatusTransferMoney(itemm.id, status);
            if (resApi.status) {
                Toast(resApi.message, 'success');
                onRefresh();
            } else {
                Toast(resApi.message, 'error');
            }
        }
    }
    return <>
        <Dropdown
            trigger={['click']}
            dropdownRender={()=><div

                className="flex flex-col py-1.5 min-w-[120px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-900 bg-white rounded ">

                <span
                    onClick={e => {
                        e.stopPropagation()
                        setItemUpdate(item);
                        naviagate(`/accountant/transfer_withdrawal_money/${item.id}`)
                    }}
                    className="py-2 px-3 text-lmd text-gray-700 hover:bg-gray-100 cursor-pointer"
                >
                    {t('view_detail')}
                </span>
                
                <span
                    onClick={() => { handleUpdateStatus(item, TRANSFER_WITHDRAWAL_MONEY_STATUS.CANCEL) }}
                    className={`py-2 px-3 text-lmd ${item.status === TRANSFER_WITHDRAWAL_MONEY_STATUS.NOT_TRANSFER ? 'text-gray-700 hover:bg-gray-100 cursor-pointer' : 'text-gray-300 '}`}
                >
                    {t('cancel')}
                </span>
            </div >}
        >
            <button className="h-7 w-7 flex items-center justify-center rounded-full hover:bg-gray-100" onClick={e => e.stopPropagation()}>
                <IconBase icon='more-2' size={16} />
            </button>
        </Dropdown >
    </>
})