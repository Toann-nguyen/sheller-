
import { Dropdown, MenuProps, Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, CONTACT_JOB_TYPE, ProductPriceQuoteModel, REASON_REFUSE_APPROVE_PRODUCT_QUOTE } from "core-model";
import { ApproveProductQuoteContextType, useCreateProductQuote } from "core-modules";
import { DataProductPriecParamModel, ProductQuoteAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { BroadcastService } from "src/based/common/utils/broadcast-service";
import { getTheFirstLetter, hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonIcon, CheckBox, IconBase, Toast } from "web-components";
import { ModalRefuse } from "../../containers/approve-product-quote/modal-refuse/modal-refuse";
import { ModalPrintProductQuote } from "../../containers/product-price-quote/modal-print/modal-print-combo-packing";

interface IProps {
    item: ProductPriceQuoteModel
    context: any
}

export const ItemProductPriceQuote = observer(({ item, context }: IProps) => {
    const [closeModalRefuse, onCloseModalRefuse] = useState(false);
    const { onRefresh, setDataSelect, dataSelect } = useContext(context) as ApproveProductQuoteContextType
    const [t, i18n, ready] = useTranslation("product_price_quote")
    const [data, _] = useState(new DataProductPriecParamModel())
    const { inintData } = useCreateProductQuote(data, item)
    const [modalOpen, setModalOpen] = useState<boolean>(false)
    const sendMessage = () => {
        const broadcastService = BroadcastService.getInstance('my-channel');
        let messageData = {
            trigger: true,
            entity_id: item.id,
            action: 'update'
        }
        broadcastService.postMessage(messageData);
    };

    const handleSaveApprove = async () => {
        const reQuestApprove = [item.id]
        let params = {
            ids: reQuestApprove,
            approval_status: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.APPROVED
        }
        showLoading()
        let res = await ProductQuoteAPI.approveProductQuote(params);
        if (res.Status) {
            setDataSelect([])
            onRefresh()
            sendMessage()
            Toast(res.Message || "", 'success');
        } else {
            Toast(res.Message || "", 'error')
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

    const onSelectType = (key, item) => {
        if (key == "preview") {
            handlePreviewQuote(item)
        }
    };


    const dataFilter = [
        {
            id: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.WAIT_APPROVE,
            label: t('wating_for_approval')
        },
        {
            id: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.APPROVED,
            label: t('approved')
        },
        {
            id: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT,
            label: t('refuse')
        },
    ];

    const dataRadio = [
        {
            label: t('radio_label1'),
            value: REASON_REFUSE_APPROVE_PRODUCT_QUOTE.INCONSISTENT
        },
        {
            label: t('radio_label2'),
            value: REASON_REFUSE_APPROVE_PRODUCT_QUOTE.OTHER
        },
    ];

    const menus: MenuProps['items'] = [
        {
            key: 'preview',
            label: t('preview'),
        },
    ];

    useEffect(() => {
        const broadcastService = BroadcastService.getInstance('my-channel');
        const observer = (msg) => {
        };
        broadcastService.subscribe(observer);
        return () => {
            broadcastService.unsubscribe(observer);
        };
    }, []);


    const renderDropdown = () => {
        return <div className=" flex-col flex min-w-[180px] p-3 bg-white  drop-shadow-xl">
            <span>{t("creation_date")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
            <span>{t("creator")}: {item.created_by_name}</span>
        </div>
    }

    return (
        <div className=" hover:shadow-lg w-full p-3 border-b flex-row flex group2 space-x-2">
            <div className="w-10 ">
                <CheckBox
                    primary
                    onChange={(isCheck) => {
                        if (isCheck) {
                            setDataSelect([...dataSelect, item])
                        } else {
                            setDataSelect(dataSelect.filter(el => el.id != item.id))
                        }
                    }}
                    checked={!!dataSelect.find(el => el.id == item.id)}
                    disabled={item.approval_status != APPROVE_PRODUCT_QUOTE_SHEET_TYPE.WAIT_APPROVE}
                />
            </div>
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
                            <IconBase icon="profile-outline" size={16} />
                            {
                                item.subject_type == CONTACT_JOB_TYPE.PERSONAL ?
                                    <span>{item.object_name} - {item.object_phone}</span>
                                    :
                                    <span>{item.object_company} - {item.object_phone}</span>
                            }
                        </div>
                        <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="location-outline" size={16} />
                            <span>{item.object_address}</span>
                        </div>
                        {item.object_company && <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="location-outline" size={16} />
                            <span>{item.object_company}</span>
                        </div>}
                    </div>
                    <div className=" flex flex-col flex-none">
                        <span className="text-md text-gray-500">{t("value")}: ({CURRENCY_MONEY.VND}) </span>
                        <span className="font-medium">{currencyFormat(item.total_amount)}  </span>
                    </div>
                </div>
            </div>
            <div className="flex flex-row w-1/4 items-center justify-center">
                {item.approval_status == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT &&
                    <div className="flex flex-col ">
                        <div className=" flex flex-row flex-none gap-1">
                            <span className="text-md text-gray-500">{t("reason")}: </span>
                            <span className="font-medium">{dataRadio.find(x => x.value == item.reason_type)?.label}  </span>
                        </div>
                        {item.reason_description && <div className=" flex flex-col flex-none">
                            <span className="text-md text-gray-500">{t("description")} </span>
                            <span className="font-medium">{item.reason_description}  </span>
                        </div>}
                    </div>
                }
                {item.approval_status == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.WAIT_APPROVE &&
                    <ButtonAdd
                        menus={[
                            {
                                icon: <IconBase icon='close-outline' size={'16px'} />,
                                key: APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT,
                                label: t('refuse'),
                                onClick: () => {
                                    onCloseModalRefuse(true);
                                },
                            },
                            {
                                icon: <IconBase icon='eye-outline' size={'16px'} />,
                                key: "preview",
                                label: t('preview'),
                                onClick: () => {
                                    handlePreviewQuote(item)
                                },
                            },
                        ]}
                        onClick={() => {
                            handleSaveApprove();
                        }}
                        iconLeft={'done-outline'}
                        label={t('approve')!}
                        template='ActionBlueOutline'
                    />
                }
            </div>
            <div className="flex-[0.5] h-full flex flex-col  justify-between ">
                <div className="flex flex-row justify-end space-x-5 items-center">
                    <span className="text-blue-300 bg-blue-50 font-medium -skew-x-12 px-3">
                        <span className="skew-y-0">{dataFilter.find(el => el.id == item.approval_status)?.label}</span>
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
                        <div className=" text-white bg-blue-600 w-6 h-6 flex items-center justify-center rounded-full "> {getTheFirstLetter(item.created_by_name).toUpperCase() || ""}</div>
                    </button>
                </Dropdown>

            </div>
            <Modal
                closable={false}
                open={closeModalRefuse}
                footer={null}
                onCancel={() => {
                    onCloseModalRefuse(false);
                }}
                className='ant-refuse-single-quote-price'
            >
                <ModalRefuse
                    item={item}
                    dataFilter={dataFilter}
                    sendMessage={sendMessage}
                    onCloseModal={(value) => onCloseModalRefuse(value)} />
            </Modal>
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