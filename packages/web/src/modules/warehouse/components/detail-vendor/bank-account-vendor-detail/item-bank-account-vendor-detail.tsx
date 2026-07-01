import { CompanyDetailBankAccountModel } from 'core-model';
import { useVendorDetailContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ModalConfirmationDelete } from 'src/based/components/custom/modal-confirmation-delete';
import { Colors } from 'web-assets';
import { IconBase, ImageView } from 'web-components';

interface IProps {
    item: CompanyDetailBankAccountModel;
    setOpenModal: (value: boolean) => void;
}

export const ItemBankAccountVendorDetail = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { getItemUpdateBankAccount, onDeleteBankAccount } = useVendorDetailContext();
    const [openModal, setOpenModal] = useState(false);
    const { item } = props;
    return (
        <div key={item?.id} className='flex flex-row w-full items-center justify-between border-b space-x-2 p-3 group hover:shadow-md cursor-pointer' >
            <ImageView id={item?.bank_id} src={item?.bank_logo} className='w-[88px] h-[46px] object-cover flex-none border border-gray-100 rounded-sm px-1 py-2' />
            <div className='flex flex-col w-full'>
                <div className='font-medium text-llg'>{item?.account_name}</div>
                <div className='text-lmd text-gray-700'>{item?.bank_name}</div>
            </div>
            <div className='w-[15%] flex-none'>
                <span>{item?.account_number}</span>
            </div>
            <div className='w-[15%] flex-none'>
                {item.account_type === 1 && <span>{t('personal')}</span>}
                {item.account_type === 2 && <span>{t('company')}</span>}
            </div>
            <div className="flex items-center w-[15%] flex-none invisible group-hover:visible">
                <button
                    className='px-3 py-2 rounded-[2px] border border-blue-600 text-blue-600 text-lmd'
                    onClick={() => {
                        getItemUpdateBankAccount!(Number(item.id))
                        props.setOpenModal(true)
                    }}
                >{t('update')}
                </button>
            </div>
            <div className='w-[54px] flex-none invisible group-hover:visible cursor-pointer hover:text-red-300' onClick={() => setOpenModal(true)}>
                <IconBase icon='delete-outline' size={16} color={Colors.gray[400]} />
            </div>
            {
                openModal &&
                <ModalConfirmationDelete
                    setOpen={setOpenModal}
                    openModal={openModal}
                    modalLabel={t('notification')}
                    modalTitle={t('note2')}
                    modalContent={t('are_you_sure_you_want_to_delete_this_bank_account')}
                    modalCancel={t('cancel')}
                    modalSave={t('confirm')}
                    onClickSave={() => onDeleteBankAccount!(Number(item.id))}
                />
            }
        </div>
    );
});
