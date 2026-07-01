import { currencyFormat } from "core-common";
import { QuotePriceModel } from "core-model";
import { CompanyDetailQuotePriceContextType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";
import { IconBase } from "web-components";

interface IProps {
    item: QuotePriceModel;
    index: number;
    context: any;
}
export const ItemListQuotationInCompany = observer(({item, index, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });
    const { onDeleteQuotePriceCompany } = useContext(context) as CompanyDetailQuotePriceContextType;
    const [openModal, setOpenModal] = useState(false);
    return (
        <>
            <div key={item?.id} className="w-full flex flex-row items-center h-10 group cursor-pointer hover:shadow-md">
                <span className='w-[53px] px-3 flex-none'>{index + 1}</span>
                <span className='w-[15%] flex-none px-3'>{item?.name}</span>
                <span className='w-[10%] flex-none px-3'>{moment(item?.created_at).format("DD/MM/YYYY")}</span>
                <span className='w-full px-3'>{item?.created_by_name}</span>
                <span className='w-[20%] flex-none px-3'>{`${item?.customer_data?.fullname}`}</span>
                <span className='w-[20%] flex-none px-3'>{item?.start_date ? moment(item?.start_date).format('DD/MM/YYYY') : t('no_data')} - {item?.end_date ? moment(item?.end_date).format('DD/MM/YYYY') : t('no_data')}</span>
                <span className='w-[10%] flex-none px-3'>{currencyFormat(Number(item?.total_amount))}</span>
                <div className="w-[54px] flex-none">
                    <button
                        onClick={() => {
                            setOpenModal(true)
                        }}
                        className="w-8 h-8 rounded-full hover:bg-gray-100 flex group-hover:visible hover:text-red-300 text-gray-400 invisible items-center justify-center">
                        <IconBase icon="delete-outline" size={14} color={'currentColor'} />
                    </button>
                </div>
            </div>
            {
                openModal && <ModalConfirmationDelete
                    setOpen={setOpenModal}
                    openModal={openModal}
                    modalLabel={t('notification')}
                    modalTitle={t('note2')}
                    modalContent={t('are_you_sure_you_want_to_delete_this_quote_price')}
                    modalCancel={t('cancel')}
                    modalSave={t('confirm')}
                    onClickSave={async () => await onDeleteQuotePriceCompany!(Number(item.id))}
                />
            }
        </>
    )
})