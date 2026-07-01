import { Dropdown } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, ProductPriceQuoteModel, REASON_REFUSE_APPROVE_PACKING_REQ } from "core-model";
import { useApproveProductQuoteContext } from "core-modules";
import { ProductQuoteAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, RadioGroup, Toast } from "web-components";
import './modal-refuse.css';
interface IProps {
    dataFilter: any[]
    item: ProductPriceQuoteModel;
    sendMessage?: () => void;
    onCloseModal: (value: boolean) => void;
}

export const ModalRefuse = observer(({ item, onCloseModal, dataFilter, sendMessage }: IProps) => {
    const [t, i18n, ready] = useTranslation("product_price_quote")
    const { onRefresh } = useApproveProductQuoteContext()
    const [notes, setNotes] = useState<string>()
    const [reasonRefuse, setReasonRefuse] = useState<number>()
    const [reasonRefuseErr, setReasonRefuseErr] = useState<string>("")

    const handleSave = async () => {
        if (!reasonRefuse) {
            setReasonRefuseErr(t('reason_refuse_error')!)
            return
        }
        const reQuestApprove = [item.id]
        let params = {
            ids: reQuestApprove,
            reason_type: reasonRefuse,
            reason_description: notes,
            approval_status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT
        }
        showLoading()
        let res = await ProductQuoteAPI.approveProductQuote(params);
        if (res.Status) {
            onCloseModal(false);
            clearData()
            sendMessage && sendMessage()
            onRefresh()
            Toast(res.Message || "", 'success');
            onRefresh()
        } else {
            Toast(res.Message || "", 'error')
        }
        hideLoading()
    }

    const clearData = () => {
        setNotes(undefined);
        setReasonRefuse(undefined)
        setReasonRefuseErr('')
    }

    const renderDropdown = () => {
        return <div className=" flex-col flex w-[180px] p-3 bg-white  drop-shadow-xl">
            <span>{t("creation_date")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
            <span>{t("creator")}: {item.created_by_name}</span>
        </div>
    }

    return (
        <div className='flex flex-col' onClick={(e) => e.stopPropagation()}>
            <div className='flex-none h-[52px] w-full'>
                <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('modal_title')}</span>
                    <button onClick={() => { onCloseModal(false); }}
                    >
                        <IconBase icon='close-outline' size={20} color={Colors.black} />
                    </button>
                </div>
            </div>
            <div className="w-full flex flex-col space-y-4 px-4 pt-[10px] pb-6">
                <div className=" hover:shadow-sm w-full p-3 border-b flex-row flex group2 bg-blue-50">
                    <div className="flex-[2] flex flex-col ">
                        <div
                            className=" text-llg font-medium text-start">
                            {item.name}
                        </div>
                        <div className="flex flex-row space-x-2 w-full pt-2">
                            <div className="w-full">
                                <div className="flex flex-row space-x-10">
                                    <div className=" space-x-1 flex flex-row items-center">
                                        <IconBase icon="detail-3" size={16} />
                                        <span>{t("quotation_date")}: {moment(item.start_date).format("DD/MM/YYYY")}</span>
                                    </div>
                                    <div className=" space-x-1 flex flex-row items-center">
                                        <IconBase icon="detail-3" size={16} />
                                        <span>{t("value_to")}: {moment(item.end_date).format("DD/MM/YYYY")}</span>
                                    </div>
                                </div>
                                <div className=" space-x-1 flex flex-row items-center">
                                    <IconBase icon="location-outline" size={16} />
                                    <span>{item.object_address}</span>
                                </div>
                                <div className=" space-x-1 flex flex-row items-center">
                                    <IconBase icon="location-outline" size={16} />
                                    <span>{item.object_company}</span>
                                </div>
                            </div>
                            <div className=" flex flex-col flex-none">
                                <span className="text-md text-gray-500">{t("value")}: ({CURRENCY_MONEY.VND}) </span>
                                <span className="font-medium">{currencyFormat(item.total_amount)}  </span>
                            </div>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col  justify-between ">
                        <div className="flex flex-row justify-end space-x-5">
                            <span className="text-white bg-blue-600 self-end -skew-x-12 px-3">
                                <span className="skew-y-0">{dataFilter.find(el => el.id == item.status)?.label}</span>
                            </span>
                        </div>
                        <Dropdown dropdownRender={()=>renderDropdown()}
                            trigger={["click", "hover"]}
                        >
                            <button className=" flex flex-row gap-x-1 self-end items-center">
                                <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                                <span className=" text-white bg-blue-600  px-1 py-0.5 rounded-full "> {item.created_by_name?.slice(0, 2).toUpperCase() || "NT"}</span>
                            </button>
                        </Dropdown>

                    </div>
                </div>
                <div className="flex flex-col space-y-[6px] mb-5">
                    <span className="font-medium text-lmd text-gray-900">{t('reason_label')}</span>
                    <span className="text-red-400 text-xs">{reasonRefuseErr}</span>
                    <RadioGroup
                        vertical
                        data={[
                            {
                                label: t('radio_label1'),
                                value: REASON_REFUSE_APPROVE_PACKING_REQ.REASON_REFUSE_INGREDIENT
                            },
                            {
                                label: t('radio_label2'),
                                value: REASON_REFUSE_APPROVE_PACKING_REQ.REASON_REFUSE_GROUP_BUNDLE
                            },
                        ]}
                        value={reasonRefuse}
                        className='text-md text-black'
                        onChange={(value) => setReasonRefuse(value)}
                    />
                </div>
                <div className="flex flex-col space-y-2">
                    <span className="font-medium text-lmd text-gray-900">{t('desc')}</span>
                    <textarea
                        placeholder={t('desc') || ''}
                        className="w-full h-[120px] px-3 py-[10px] border border-gray-100 placeholder:text-gray-500 focus:outline-none"
                        style={{ resize: 'none' }}
                        value={notes}
                        onChange={(e) => (setNotes(e.target.value))}
                    />
                </div>
            </div>
            <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
                <ButtonBase label={t('close') || ''} size='xs'
                    onClick={() => onCloseModal(false)}
                />
                <ButtonBase
                    template='ActionBlue'
                    size='xs'
                    label={t('apply') || ''}
                    iconLeft="save"
                    onClick={handleSave}
                />
            </div>
        </div>

    )
})
