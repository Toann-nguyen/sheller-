import { Dropdown } from "antd";
import classNames from "classnames";
import { currencyFormat, getImageViewUrl } from "core-common";
import { ReceiptPrintTemplateModal } from "core-model";
import { PlanningReceiptBillActionType } from "core-modules";
import { IBill } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { ButtonIcon } from "web-components";
import { PrintPreviewReceipt } from "web-container";
import { ButotnDownloadReceiptPdf } from "../../containers/revenue/list/planning-receip-tbill/modal-preview-receipt/lbutton-download-receipt-pdf";
import { ModalPreviewReceipt } from "../../containers/revenue/list/planning-receip-tbill/modal-preview-receipt/modal-preview-receipt";

interface IProps {
    item: IBill;
    isSub?: boolean;
}

export const ItemReceiptBill = observer(({ item, isSub }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const componentRef = useRef<any>();
    const contentRef = useRef<any>();
    const headerRef = useRef<any>();
    const footerRef = useRef<any>();
    const modalPreviewRef = useRef<any>();
    const navigate = useNavigate();
    const [actionType, setActionType] = useState<PlanningReceiptBillActionType>()
    const { cacheStore: { infoCompany } } = useCoreStores()

    let dataPrint = useMemo(() => {
        let dataPrint: ReceiptPrintTemplateModal = {
            header: {
                code: item?.code,
                created_at: moment(item?.created_at),
                amount: item?.amount,
            },
            code: item?.code,
            created_at: moment(item?.payment_at),
            amount: item?.amount,
            order: item?.order,
            contract: item?.contract,
            payer_name: item?.payer_name,
            reason: item?.reason,
            payer_address: item?.payer_address,
            province: item?.province,
            district: item?.district,
            ward: item?.ward,
            created_by: {
                id: item?.payer_information?.collecter_id,
                fullname: item?.payer_information?.collecter_name,
            },
            money_account: item?.money_account,
            payment_method: item?.payment_method,
            footer: {
                infoCompany: infoCompany,
                logoUrl: getImageViewUrl(infoCompany.image_ids),
                system_publisher_logo: "/images/logo2.png",
            }
        }
        return dataPrint
    }, [JSON.stringify(item)])

    const onActionDownload = async (e, callAsync) => {
        try {
            await callAsync(dataPrint)
        } catch (error) {
            console.warn(error)
        }
    }

    const renderDropdownAction = () => {
        let dataMenu = [
            {
                key: 1,
                label: <ButotnDownloadReceiptPdf
                    onClick={onActionDownload}
                    classNames=''
                    label={t('download_bill')}
                />,
                style: { borderRadius: 0 },
                onClick: () => {
                }
            },
            {
                key: 2,
                label: t('print_bill'),
                style: { borderRadius: 0 },
                onClick: () => {
                    setActionType(PlanningReceiptBillActionType.PRINT);
                    modalPreviewRef.current.open();
                }
            },
        ]

        let actionDefault = dataMenu[0]

        return <Dropdown
            menu={{
                items: dataMenu,
                style: { paddingInline: 0, },
                // onClick
            }}
            overlayStyle={{ paddingInline: 0 }}
            trigger={['click']}
        >
            <div className="flex flex-row items-center space-x-1 cursor-pointer">
                {actionDefault &&
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            actionDefault.onClick()
                        }
                        }
                        className="text-lmd text-blue-400">
                        {actionDefault.label}
                    </button>
                }
                <ButtonIcon
                    icon="arrowdown"
                    size="xs"
                    color={Colors.blue[400]}
                />
                {/* <IconBase icon="arrowdown" size={16} color={Colors.blue[400]} /> */}
            </div>
        </Dropdown>
    }

    const renderOverdue = () => {
        let numDays = moment(item.payment_duedate).diff(moment(item.payment_at), 'days')
        if (numDays < 0) {
            return <span className={classNames({ "text-red-300 px-2 py-1.5 rounded-full bg-red-50 ": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
        }
        if (numDays >= 0) {
            return <span className={classNames({ "text-green-500 px-2 py-1.5 rounded-lg bg-green-50": true })}>{String(0).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
        }
        return null;
    }

    return <>
        <div className="flex flex-row w-full py-3.5 px-3 flex-none border-b">
            <div className="flex-1 flex flex-col space-y-1.5">
                <span
                    onClick={() => {
                        modalPreviewRef.current.open()
                    }}
                    className="cursor-pointer text-blue-600">
                    {item?.code}
                </span>
                <div className="flex flex-col gap-1">
                    {item?.contract?.contract_number &&
                        <span
                            onClick={() => {
                                window.open(`/contract/${item?.contract?.id}`)
                            }}
                            className="cursor-pointer text-lxs text-gray-500">{t("contract")}: <span className="text-blue-600">{item?.contract?.contract_number}</span></span>
                    }
                    {item?.order?.code &&
                        <span
                            onClick={() => {
                                window.open(`/sale/approve_orders/${item?.order?.id}`)
                            }}
                            className="cursor-pointer text-lxs text-gray-500">{t("order")}: <span className="text-blue-600">{item?.order?.code}</span></span>
                    }
                    <span className="text-lxs text-gray-500">{t("collector")}: {item?.created_by.text}</span>
                    <div className="flex flex-row gap-1.5">
                        <div className="w-[65px] h-[34px] border">
                            {
                                item?.money_account?.bank_logo ?
                                    <img className="w-full h-full object-contain" src={item.money_account?.bank_logo} />
                                    : <img className="w-full h-full object-contain" src="/images/icons-new/icon-bank.png" />
                            }
                        </div>
                        <div className="flex flex-col gap-1">
                            <span className="text-lmd font-medium">{item.payment_method?.name}</span>
                            <span className="text-xs">{item?.money_account?.number}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex-1 px-3 flex flex-col space-y-1.5">
                <span className="text-llg font-medium">
                    {item?.payer_name}
                </span>
                <span>
                    <span className="text-lmd text-gray-500">{item?.payer_address} {item?.ward} {item?.district} {item?.province}</span>
                </span>
            </div>
            <div className="flex-1 px-3 flex flex-col space-y-1.5">
                <span className="text-llg font-medium">
                    {item?.payer_name}
                </span>
                <span>
                    <span className="text-lmd text-gray-500">{item?.payer_address} {item?.ward} {item?.district} {item?.province}</span>
                </span>
            </div>
            <div className="flex-1 px-3 flex flex-col space-y-1.5">
                <span className="text-llg font-medium">{currencyFormat(Number(item?.amount))}  </span>
                <span className="text-gray-500 text-lxs">{t("pay_date")}: {item?.payment_at ? moment(item?.payment_at).format("DD/MM/YYYY") : ""}</span>
                <div> {renderOverdue()}</div>
            </div>
            <div className="flex-1 px-3 flex flex-col space-y-1.5">
                <span className="text-llg font-medium">{currencyFormat(Number(item?.amount))}</span>
                <span className="text-gray-500 text-lxs">{t("deadline")}: {item?.payment_duedate ? moment(item?.payment_duedate).format("DD/MM/YYYY") : ""}</span>
            </div>
            <div className="w-[150px] px-3 flex flex-col">{renderDropdownAction()}</div>
        </div>
        <div className="fixed top-0 -left-[200%]">
            <PrintPreviewReceipt
                pageSize='A4'
                dataBill={dataPrint}
                componentRef={componentRef}
                headerRef={headerRef}
                footerRef={footerRef}
                contentRef={contentRef} />
        </div>
        <ModalPreviewReceipt ref={modalPreviewRef} dataBill={dataPrint} />

    </>
})