import { Dropdown } from "antd";
import { formatMoney } from "core-common";
import { CompanyModel, ResponseUseCase } from "core-model";
import { CompanyContextType } from "core-modules";
import { CompanyAPI } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { ModalConfirmationDelete } from "src/based/components/custom/modal-confirmation-delete";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
import { ListAvatarUserCareAndContactPointCompany } from "./company-detail/list-avatar-user-care-and-contact-point-company";
import { DropdownNoteIcon } from "./drop-down-note-icon";

interface IProps {
    item: CompanyModel;
    context: any;
}

export const ItemCompany = observer(({ item, context }: IProps) => {
    const { setCreate, setItemUpdate, onRefresh } = useContext(context) as CompanyContextType;
    const [t] = useTranslation("company", { keyPrefix: "list" });
    const navigate = useNavigate();

    const onDetail = (id) => {
        navigate(`/sale/company/${id}`)
    }

    const itemSumary = item?.summary

    return <button onClick={() => onDetail(item?.id)} className="px-3 py-3 group w-full flex flex-row hover:bg-gray-50" >
        <div className="flex flex-row space-x-2 w-full">
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-[106px] h-[60px] object-cover" />
                :
                <div className="w-[106px] h-[60px] object-cover flex justify-center items-center p-3 border border-gray-100">
                    <img src={'/images/logo.png'} />
                </div>
            }
            <div className="flex flex-col justify-start items-start space-y-2 text-lmd">
                <span className="text-llg font-medium">{`${item?.name} (MST: ${item?.tax_code})`}</span>
                <div className="text-gray-700 flex flex-row items-start space-x-1">
                    <IconBase icon="location-outline" size={"16px"} color={Colors.gray[500]} />
                    <span className=" text-left">{`${item?.address}, ${item?.ward}, ${item?.district}, ${item?.province}`}</span>
                </div>
                <div className="text-gray-700 flex flex-row items-center space-x-1">
                    <IconBase icon="vali-outline" size={"16px"} color={Colors.gray[500]} />
                    <span className="">{`${item?.representative || t('no_representative')} `}</span>
                </div>
                <div className="flex flex-row items-center space-x-6 text-gray-500">
                    <DropdownNoteIcon icon="contract-outline" description={t('number_of_existing_contracts')} name="" data={itemSumary?.active_contract || 0} />
                    <DropdownNoteIcon icon="bill-outline" description={t('number_of_orders_per_year')} name="" data={itemSumary?.total_order || 0} />
                    <DropdownNoteIcon icon="income-outline" description={t('one_year_revenue')} name="" data={formatMoney(itemSumary?.revenue || 0) || 0} />
                    <DropdownNoteIcon icon="debt-outline" description={t('amount_the_company owes')} name="" data={formatMoney(itemSumary?.outstanding_debt || 0) || 0} />
                </div>
            </div>
        </div>
        <div className="w-1/4 flex flex-col items-end space-y-2">
            <div className="flex items-center gap-2.5">
                <span className={item.is_active ? `text-green-500 font-medium` : 'text-red-400 font-medium'}>{t((item?.is_active_title?.toLowerCase()) ?? '')}</span>
                <MoreDropdown item={item} onRefresh={onRefresh} />
            </div>
            {
                itemSumary?.user_care || itemSumary?.contact_point ? <ListAvatarUserCareAndContactPointCompany data={itemSumary} /> : null
            }
        </div>
    </button>
})


const MoreDropdown = observer(({ item, onRefresh }) => {
    const [t] = useTranslation("company", { keyPrefix: "list" });
    const [openModal, setOpenModal] = useState(false);

    const handleDelete = async () => {
        // e.stopPropagation()
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        await CompanyAPI.deleteCompany(item.id).then(async resApi => {
            if (resApi.Status) {
                res.status = true
                res.message = resApi.Message
                await onRefresh()
            } else {
                res.status = false
                res.message = resApi.Message
            }
        })
        return res;
    }
    return <>
        <Dropdown
            trigger={['hover']}
            dropdownRender={()=><div
                onClick={e => {
                    e.stopPropagation()
                    setOpenModal(true)
                }}
                className="flex flex-col py-1.5 min-w-[120px] h-[44px] border-x border-b shadow-[0_4px_16px_0px_#00000026] text-gray-900 bg-white rounded cursor-pointer">
                <span className="py-2 px-3 text-lmd text-gray-700">{t('delete')}</span>
            </div >}
        >
            <button className="rounded-[36px] hover:bg-gray-100 w-[28px] h-[28px] flex items-center justify-center" onClick={e => e.stopPropagation()}>
                <IconBase icon='more-2' size={16} />
            </button>
        </Dropdown >

        {
            openModal && <ModalConfirmationDelete
                setOpen={setOpenModal}
                openModal={openModal}
                modalLabel={t('notification')}
                modalTitle={t('note2')}
                modalContent={t('are_you_sure_you_want_to_delete_this_company')}
                modalCancel={t('cancel')}
                modalSave={t('confirm')}
                onClickSave={ async () => await handleDelete()}
            />
        }
    </>
})
