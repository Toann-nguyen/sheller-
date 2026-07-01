import { currencyFormat } from 'core-common';
import { CompanyDetailContractModel, CONTRACTS_TYPE } from 'core-model';
import { CompanyDetailContractContextType } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ModalConfirmationDelete } from 'src/based/components/custom/modal-confirmation-delete';
import { IconBase } from 'web-components';

interface IProps {
    item: CompanyDetailContractModel;
    index: number;
    context: any;
}

export const ItemContractCompanyDetail = observer((props: IProps) => {
    const { item, index } = props;
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const { onDeleteContractCompany } = useContext(props.context) as CompanyDetailContractContextType;
    const [openModal, setOpenModal] = useState(false);
    const dataContractType = [
        {
            id: CONTRACTS_TYPE.ALL,
            name: t("all"),
        },
        {
            id: CONTRACTS_TYPE.BUY,
            name: t("buy"),
        },
        {
            id: CONTRACTS_TYPE.SELL,
            name: t("sell"),
        },
        {
            id: CONTRACTS_TYPE.RULE,
            name: t("rule"),
        },
        {
            id: CONTRACTS_TYPE.OTHER,
            name: t("other"),
        },
        {
            id: CONTRACTS_TYPE.ADDENDUM,
            name: t("appendix"),
        },
    ]
    return (
        <>
            <div key={index} className='flex flex-row w-full h-10 items-center border-b group'>
                <span className='w-[53px] px-3 flex-none'>{index + 1}</span>
                <span className='w-[15%] flex-none px-3'>{item.contract_number}</span>
                <span className='w-[5%] flex-none px-3'>{dataContractType.find(it => it.id === Number(item?.contract_type))?.name}</span>
                <span className='w-[10%] flex-none px-3'>{item?.created_at ? moment(item.created_at).format('DD/MM/YYYY') : t('no_data')}</span>
                <span className='w-full px-3'>{item.created_by_name}</span>
                <span className='w-[20%] flex-none px-3'>{item?.start_date ? moment(item?.start_date).format('DD/MM/YYYY') : t('no_data')} - {item?.end_date ? moment(item?.end_date).format('DD/MM/YYYY') : t('no_data')}</span>
                <span className='w-[10%] flex-none px-3'>{item?.signing_date ? moment(item.signing_date).format('DD/MM/YYYY') : t('no_data')}</span>
                <span className='w-[10%] flex-none px-3'>{currencyFormat(item?.contract_value)}</span>
                <span className='w-[54px] flex-none px-3'>
                    <button className='w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-400 hover:text-red-300 invisible group-hover:visible'
                        onClick={() => setOpenModal(true)}
                    >
                        <IconBase icon='delete-outline' size={16} color="currentColor" />
                    </button>
                </span>

            </div>
            {
                openModal && <ModalConfirmationDelete
                    setOpen={setOpenModal}
                    openModal={openModal}
                    modalLabel={t('notification')}
                    modalTitle={t('note2')}
                    modalContent={t('are_you_sure_you_want_to_delete_this_contract')}
                    modalCancel={t('cancel')}
                    modalSave={t('confirm')}
                    onClickSave={async () => await onDeleteContractCompany!(Number(item.id))}
                />
            }
        </>
    );
});
