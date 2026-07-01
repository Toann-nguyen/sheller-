
import { Dropdown, MenuProps, Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, PRODUCT_QUOTE_SHEET_TYPE, ProductPriceQuoteModel } from "core-model";
import { useCreateProductQuote, useManageProductQuoteBillTypesContext } from "core-modules";
import { DataProductPriecParamModel, ProductQuoteAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getTheFirstLetter, hideLoading, showLoading } from "web-common";
import { ButtonIcon, IconBase, Toast } from "web-components";
import { ModalPrintProductQuote } from "../../containers/product-price-quote/modal-print/modal-print-combo-packing";
const { confirm } = Modal
interface IProps {
    item: ProductPriceQuoteModel
    type: PRODUCT_QUOTE_SHEET_TYPE
}

export const ItemProductPriceQuote = observer(({ item, type }: IProps) => {
    const [t, i18n, ready] = useTranslation("product_price_quote")
    const [data, _] = useState(new DataProductPriecParamModel())
    const { inintData } = useCreateProductQuote(data, item)
    const [modalOpen, setModalOpen] = useState<boolean>(false)
    const { setItemUpdate, onRefresh, setCreateOrUpdate } = useManageProductQuoteBillTypesContext()

    const handleCancelProductQuote = async (itemValue) => {
        showLoading()
        let res = await ProductQuoteAPI.updateProductQuoteStatus(item.id, { status: PRODUCT_QUOTE_SHEET_TYPE.CANCELED })
        if (res.Status) {
            Toast(res.Message || "", "success")
            onRefresh()
        } else {
            Toast(res.Message || "", "error")
        }
        hideLoading()
    }

    const handlePreviewQuote = async (itemValue) => {
        showLoading()
        let res = await inintData(itemValue.id)
        if (res.status) {
            setModalOpen(true)
        }
        hideLoading()
    }

    const onClose = () => {
        setModalOpen(false)
    }

    const handleUpdateProductQuote = async (itemValue) => {
        try {
            setItemUpdate(itemValue)
            setCreateOrUpdate(true)
        } catch (error) {
            console.warn(error)
        }
    }

    const handleCreateCoppyProductQuote = async (itemValue) => {
        try {
            showLoading()
            let res = await ProductQuoteAPI.duplicateProductQuote(itemValue.id)
            if (res.Status) {
                Toast(res.Message || "", "success")
                onRefresh()
            } else {
                Toast(res.Message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }

    const openModalCancelQuote = () => {
        confirm({
            title: t('warning'),
            content: t('ask_cancel_quote'),
            okText: t('confirm'),
            onOk() {
                handleCancelProductQuote(item)
            },
            onCancel() {
                console.log('Cancel');
            },
        })
    }

    const onSelectType = (key, item) => {
        if (key == "update") {
            handleUpdateProductQuote(item)
        }
        if (key == 'create_copy') {
            handleCreateCoppyProductQuote(item)
        }
        if (key == "preview") {
            handlePreviewQuote(item)
        }
        if (key == "cancel") {
            openModalCancelQuote()
        }
    };

    const dataApprove = [
        {
            status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.UNAPPROVED,
            title: t("pending_approval")
        },
        {
            status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.WAIT_APPROVE,
            title: t("waiting_approval1")
        },
        {
            status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.APPROVED,
            title: t("approved")
        },
        {
            status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT,
            title: t("rejected")
        },
    ]

    const menus: MenuProps['items'] = [
        {
            key: 'update',
            label: t('update'),
            disabled: item.status == PRODUCT_QUOTE_SHEET_TYPE.CANCELED || item.status == PRODUCT_QUOTE_SHEET_TYPE.COMPLETED
        },
        {
            key: 'create_copy',
            label: t('create_copy'),
        },
        {
            key: 'preview',
            label: t('preview'),
        },
        {
            key: 'cancel',
            label: t('cancel'),
            disabled: item.status == PRODUCT_QUOTE_SHEET_TYPE.CANCELED || item.status == PRODUCT_QUOTE_SHEET_TYPE.COMPLETED
        }
    ];

    const dataFilter = [
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.NEW,
            label: t('create_receipt')
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.ACCEPTED,
            label: t('approve')
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.SEND_CUSTOMER,
            label: t('send_to_customer')
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.COMPLETED,
            label: t('complete')
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.CANCELED,
            label: t('cancel')
        },
    ];

    const renderDropdown = () => {
        return <div className=" flex-col flex w-[180px] p-3 bg-white  drop-shadow-xl">
            <span>{t("creation_date")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
            <span>{t("creator")}: {item.created_by_name}</span>
        </div>
    }

    return (
        <div className=" hover:shadow-lg w-full p-3 border-b flex-row flex group2">
            <div className="flex-[2] flex flex-col ">
                <div>
                    <button
                        onClick={() => {
                            window.open("/sale/expected_price/" + item.id, '_blank')
                        }}
                        className=" text-llg font-medium text-start">
                        {item.name}
                    </button>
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
                            <IconBase icon="profile-outline" size={16} />
                            <span>{item.object_name} - {item.object_phone}</span>
                        </div>
                        <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="location-outline" size={16} />
                            <span>{item.object_address}</span>
                        </div>
                        {/* {item.object_company && <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="company-outline" size={16} />
                            <span>{item.object_company}</span>
                        </div>} */}
                    </div>
                    <div className=" flex flex-col flex-none">
                        <span className="text-md text-gray-500">{t("value")}: ({CURRENCY_MONEY.VND}) </span>
                        <span className="font-medium">{currencyFormat(item.total_amount)}  </span>
                    </div>
                </div>
            </div>
            {type == PRODUCT_QUOTE_SHEET_TYPE.ACCEPTED ? <div className="w-1/3 flex flex-col justify-center items-end">
                <div className="bg-blue-50 py-1 px-2.5 rounded-full text-blue-600">
                    <span>{dataApprove.find(el => el.status == item.approval_status)?.title}</span>
                </div>
            </div>
                : <div className="w-1/3"></div>
            }
            <div className="flex-1 h-full flex flex-col  justify-between ">
                <div className="flex flex-row justify-end space-x-5 items-center">
                    <span className="text-blue-300 bg-blue-50 font-medium -skew-x-12 px-3">
                        <span className="skew-y-0">{dataFilter.find(el => el.id == item.status)?.label}</span>
                    </span>
                    <Dropdown
                        trigger={['click']}
                        menu={{
                            items: menus,
                            selectable: true,
                            onClick: ({ key }) => {
                                onSelectType(key, item);
                            }
                        }}
                    >
                        <ButtonIcon
                            size="xs"
                            icon="more-2"
                            onClick={() => { }}
                        />
                    </Dropdown>
                </div>
                <Dropdown dropdownRender={()=>renderDropdown()}
                    trigger={["click", "hover"]}
                >
                    <button className=" flex flex-row gap-x-1 self-end items-center">
                        <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                        <div className=" text-white bg-blue-600  h-6 w-6 flex items-center justify-center rounded-full "> {getTheFirstLetter(item.created_by_name).toUpperCase() || "NT"}</div>
                    </button>
                </Dropdown>

            </div>
            {data.id && modalOpen && <ModalPrintProductQuote
                label={t("preview")!}
                type="preview"
                dataMapping={data}
                isOpen={modalOpen}
                onCloseModal={() => onClose()}
            />}
        </div>
    )
})