import { InventoryListModel } from 'core-model';
import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { Colors } from "web-assets";
import { ButtonBase, IconBase } from "web-components";

interface IProps {
    item?: InventoryListModel;
    onCloseModal: (value: boolean) => void;
}

export const ModalViewTransitionBill = observer(({ onCloseModal, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: "create_inventory" });

    return (
        <div className='flex w-full flex-col justify-between'>
            {/*  header */}
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('transition_bill_list')} {t("of").toLowerCase()} {item?.code}</span>
                    <button onClick={() => { onCloseModal(false) }}>
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            {/* content */}
            <div className='w-full flex flex-col'>
                {item?.stock_transfer_list_info?.map((el, index) => (
                    <div key={index} className="w-full px-3 py-2 flex flex-row items-center justify-between border-b-[1px]">
                        <div className="flex flex-col justify-center space-y-1">
                            <span className="text-lmd font-medium text-black line-clamp-1">{el.code}</span>
                            <span className="text-lxs text-gray-700">{t("date_create")}: {moment(el?.created_at).format("HH:MM DD/MM/YY")}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className='flex-none h-[52px]  w-full'>
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 px-3  border-t-[1px] border-gray-100'>
                    <ButtonBase template='ActionBlueOutline' label={t('cancel') || ''} size='xs' onClick={() => { onCloseModal(false) }} />
                </div>
            </div>
        </div >
    );
})