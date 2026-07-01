import { Modal } from "antd";
import { useCompanyDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ItemBankingCompanyDetail } from "src/modules/sale/components/company/company-detail/item-bacnking-company";
import { ButtonBase, IconBase } from "web-components";
import { ModalAddBankAccount } from "./modal-add-bank-account/modal-add-bank-account";
import './modal-add-bank-account/modal-add-bank-account.css';
export const ListBankingInCompany = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const [addBankAccount, setAdd] = useState<boolean>();
    const { dataBankAccount, onResetFormBankAccount } = useCompanyDetailContext();
    return <div className="py-3">
        {
            Boolean(dataBankAccount?.length) && <>
                {dataBankAccount?.map((item, index) =>
                    <ItemBankingCompanyDetail item={item} key={index} setOpenModal={setAdd}/>
                )}
                <div className="flex items-center justify-between gap-1 m-3 h-[20px] w-[55px]" onClick={() => setAdd(true)}>
                    <IconBase icon='add-outline' className="cursor-pointer" color="#276EF1" size='16' />
                    <span className='text-blue-400 cursor-pointer text-md' >{t('add')}</span>
                </div>
            </>
        }
        {!dataBankAccount?.length && <EmptyListBankingInCompany setAdd={setAdd} />}
        {addBankAccount && (
            <Modal
                closable={false}
                open={addBankAccount !== undefined}
                style={{ height: 300 }}
                zIndex={9999}
                footer={null}
                onCancel={() => {
                    onResetFormBankAccount();
                    setAdd(undefined);
                }}
                className="custome-modal"
            >
                <ModalAddBankAccount onCloseModal={setAdd} />
            </Modal>
        )}
    </div>
});

const EmptyListBankingInCompany = observer(({ setAdd }) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <div className="flex flex-col justify-center items-center gap-3 h-[350px]">
            <IconBase icon="card-outline" color="#CBCBCB" className="w-[60px] h-[60px]" />
            <span className="text-lmd text-gray-500">{t('there_are_no_backing_account_yet')}</span>
            <ButtonBase
                label={t('add_bank_account')!}
                size='xs'
                type='button'
                template='ActionBlueOutline'
                onClick={() => setAdd(true)}
                className="rounded-none"
            />
        </div>
    )
})