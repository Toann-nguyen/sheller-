import { Dropdown } from "antd";
import { createStringQRBanking, currencyFormat } from "core-common";
import { IPrintPosTemplate, ORDER_TYPE, POSProductExtend } from "core-model";
import { CreateOrderProductInPosContextProvider, usePosManagementContext, usePOSOrderContext } from "core-modules";
import { ActionScanRFIDType } from "core-server";
import { useCoreStores } from "core-store";
import { runInAction } from "mobx";
import { observer } from "mobx-react";
import moment from "moment";
import QRCode from "qrcode.react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useReactToPrint } from "react-to-print";
import { SelectCustomerPOSContainer } from "src/based/containers/select-customer-pos";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, IconBase, Toast } from "web-components";
import { ModalNotiFyWarning, PrintPosTemplate } from "web-container";
import { InforCheckoutPos } from "./info-checkout-pos";
import { ModalAddNewCustomer } from "./modal-add-new-customer/modal-add-new-customer";
import { ModalConfirmRFID } from "./modal-confirm-rfid/modal-confirm-rfid";
import { ModalPlacingOrder } from "./modal-placing-order/modal-placing-order";
import "./modal-select-payment/modal-select-payment.css";
import { PaymentMethod } from "./payment-method";

export const CheckoutPos = observer(() => {
    const { t, i18n, ready } = useTranslation("pos")
    const { data, updatePriceFromGroup, onPayment, onClear, onScan, onStop } = usePOSOrderContext();
    const { data: dataPos } = usePosManagementContext();
    const modalAddCustoemrRef = useRef<any>(null);
    const componentPrintRef = useRef<any>(null);
    const [openModal, setOpenModal] = useState<boolean>(false)
    const [openWarning, setOpenWarning] = useState<boolean>(false)
    const [message, setMessage] = useState<string>("")
    const { cacheStore } = useCoreStores()
    let { infoCompany } = cacheStore;
    const openConfirmRef = useRef<any>(null);

    const handlePrintContract = useReactToPrint({
        content: () => componentPrintRef.current
    })

    let customerGroupsType = cacheStore.listCustomerTypes.map((obj) => {
        return {
            key: String(obj.id),
            label: obj.name
        }
    })

    const onSelectPriceGroup = (key) => {
        runInAction(() => {
            data.customer_group_id = Number(key)
            data.customer_group = customerGroupsType.find(x => x.key === key);
        })
        updatePriceFromGroup();
    }

    const checkUserInput = async () => {
        let allProductHasInWareHouse = data.products.every((item) => checkAvaliable(item));
        if (data.products.length === 0) {
            setMessage("please_select_product")
            setOpenWarning(true)
            return false;
        }
        if (data.payment_method_id === undefined) {
            setMessage("please_select_payment_method")
            setOpenWarning(true)
            return false;
        }
        if (!data.customer) {
            setMessage("please_select_customer")
            setOpenWarning(true)
            return false;
        }
        if (!allProductHasInWareHouse) {
            setMessage("product_not_avaliable")
            setOpenWarning(true)
            return false;
        }
        if (Number(data.customerCash) < Number(data.totalPayment)) {
            setMessage("customer_cash_not_enough")
            setOpenWarning(true)
            return false;
        }
        return true
    }

    const onPaymentAuto = async () => {
        try {
            showLoading()
            let res = await onPayment(true);
            hideLoading()
            if (res.status) {
                Toast(t("create_order_success"), "success");
                if (data.check_export_bill) {
                    handlePrintContract()
                }
                onClear()
                dataPos.confirmRFID = false;
            } else {
                Toast(t(res.message!), "error");
            }

        } catch (e) {
            hideLoading();
        }
    }

    const onPaymentAction = async () => {
        try {
            let check = await checkUserInput()
            if (check) {
                showLoading();
                let res = await onPayment();
                if (res.status) {
                    Toast(t("create_order_success"), "success");
                    if (data.check_export_bill) {
                        handlePrintContract()
                    }
                    onClear()
                } else {
                    Toast(t(res.message!), "error");
                }
                hideLoading();
            }
        } catch (e) {
            hideLoading();
        }
    }

    const onOrderItem = async () => {
        if (data.products.length === 0) {
            setMessage("please_select_product")
            setOpenWarning(true)
            return
        }
        setOpenModal(true)
    }

    const onCheckItemPrint = async () => {
        let check = await checkUserInput()
        if (check) {
            handlePrintContract()
        }
    }

    useMemo(async () => {
        if (data.money_account && data.money_account_id && data.totalAmount > 0) {
            let res = await createStringQRBanking(data.totalAmount.toString(), data.money_account?.bank_bin, data.money_account?.number, data.codePayment);
            data.strQRCode = res;
        }
    }, [data.money_account, data.money_account_id, data.totalAmount])

    useEffect(() => {
        const handleActionPayment = () => {
            onPaymentAction();
        }

        window.eventEmiter.on("eventPayment", handleActionPayment);
        return () => {
            window.eventEmiter.off("eventPayment", handleActionPayment);
        };
    }, []);
    useEffect(() => {
        const handleInPosBill = () => {
            if (dataPos.activeTab == data.id) {
                onCheckItemPrint()
            }
        }
        window.eventEmiter.on("eventAlt1", handleInPosBill);
        return () => {
            window.eventEmiter.off("eventAlt1", handleInPosBill);
        };
    }, []);


    useEffect(() => {
        const handleActionPayment = () => {
            onOrderItem();
        }

        window.eventEmiter.on("eventPosPlaceOrder", handleActionPayment);
        return () => {
            window.eventEmiter.off("eventPosPlaceOrder", handleActionPayment);
        };
    }, []);



    const checkAvaliable = (item: POSProductExtend) => {

        let check = true;
        if (item.storeAvailable.length == 0) {
            check = false;
        }
        if (item.storeAvailable.length > 0) {
            item.posQuantity.forEach((qty) => {
                let avalableQaty = item.storeAvailable.find(x => x.counting_unit_id == qty.counting_unit_id);
                if (avalableQaty) {
                    if (Number(avalableQaty?.qty) < Number(qty.qty) || Number(qty.qty) <= 0) {
                        check = false;
                    }
                } else {
                    check = false;
                }
            })
        }
        return check;
    }

    let dataBill = useMemo(() => {
        let newbill: IPrintPosTemplate = {
            company_name: infoCompany.name ? infoCompany.name : "",
            company_address: (infoCompany.address ? infoCompany.address : "") + (infoCompany.ward ? infoCompany.ward : "") + (infoCompany.district ? infoCompany.district : "") + (infoCompany.province ? infoCompany.province : ""),
            bill_number: "",
            customer: data.customer ? data.customer : undefined,
            created_at: moment().format("DD/MM/YYYY HH:mm"),
            products: data.products.map((item) => {
                return {
                    name: item.name,
                    quantity: item.posQuantity[0].qty?.toString(),
                    counting_unit_name: item.posQuantity[0].counting_unit_name,
                    price: currencyFormat(item.posQuantity[0].price),
                    total_price: currencyFormat(Number(item.posQuantity[0].qty) * Number(item.posQuantity[0].price))
                }
            }),
            total_product_price: currencyFormat(data.totalAmount),
            total_tax: currencyFormat(data.totalTax),
            total_discount: currencyFormat(data.discount),
            total_payment: currencyFormat(data.totalPayment),
            customer_payment: currencyFormat(data.customerCash),
            change: currencyFormat(data.totalCashback),
            qr_code: data.strQRCode ? data.strQRCode : "",
        }
        return newbill
    }, [JSON.stringify(data), infoCompany])

    const onScanProduct = async () => {
        showLoading();
        onScan();
        setTimeout(() => {
            hideLoading();
            onStop();
        }, 5000);
    }

    const onReScan = () => {
        data.productSellAuto = [];
        data.dataTags = [];
        onScanProduct();
    }

    const onNextStepRFID = () => {
        if (data.errorTags) {
            Toast(t("product_with_tag_avaliable"), "error");
            return;
        }
        openConfirmRef.current?.open();
    }

    useEffect(() => {
        if (data.errorTags) {
            Toast(t("product_with_tag_avaliable"), "error");
        }
    }, [data.errorTags])

    return <div className="w-[342px] flex flex-col flex-none h-full space-y-3  border-l-4" >
        <div className="h-full flex flex-col  overflow-y-auto" style={{ minHeight: 0 }}>
            <div className="flex flex-row items-center p-3 space-x-2">
                <span>{t("price_group")}:</span>
                <Dropdown
                    menu={{
                        items: customerGroupsType,
                        selectedKeys: [String(data.customer_group_id)],
                        onClick: (info) => onSelectPriceGroup(info.key)
                    }}
                >
                    <button className="flex flex-row space-x-1 items-center">
                        <span>{cacheStore.listCustomerTypes.find(x => x.id === data.customer_group_id)?.name}</span>
                        <IconBase icon="arrowdown" size={12} />
                    </button>
                </Dropdown>
            </div>
            <div className="flex p-3">
                <SelectCustomerPOSContainer
                    placeholder={t('enter_customer')!}
                    onSelect={(item) => {
                        data.customer = item;
                    }}
                    item={data.customer}
                />
            </div>
            <ModalAddNewCustomer ref={modalAddCustoemrRef} />
            <InforCheckoutPos />
            <PaymentMethod />
            <div className="flex flex-row items-center">
                <CheckBox checked={data.check_export_bill}
                    onChange={() => data.check_export_bill = !data.check_export_bill} />
                <span>{t("export_bill")}</span>
            </div>
            <div className="flex justify-center items-center">
                {data.strQRCode &&
                    <QRCode value={data.strQRCode} />
                }
            </div>
        </div>
        <div className="bg-white flex flex-col space-y-1 px-3 ">
            {dataPos.selerMode == "manual" && <div className="py-4 w-full flex flex-col gap-2">
                <ButtonBase
                    onClick={onPaymentAction}
                    label={t("pay")!}
                    template="ActionGreen"
                    className="w-full justify-center"
                />
                {/* <ButtonBase
                    onClick={onOrderItem}
                    label={t("order_item")!}
                    template="ActionGreenOutline"
                    className="w-full justify-center"
                /> */}
            </div>}
            {dataPos.selerMode == "auto" &&
                <>
                    {data.productSellAuto.length === 0 &&
                        <div className="py-4 w-full flex flex-col gap-2">
                            <ButtonBase
                                disabled={data.actionScan === ActionScanRFIDType.SCANNING}
                                onClick={onScanProduct}
                                label={t("scan_product")!}
                                template="ActionGreen"
                                className="w-full justify-center"
                            />
                        </div>
                    }
                    {!dataPos.confirmRFID && data.productSellAuto.length !== 0 &&
                        <div className="py-4 w-full flex flex-col gap-2">
                            <ButtonBase
                                disabled={data.actionScan === ActionScanRFIDType.SCANNING}
                                onClick={onNextStepRFID}
                                label={t("next")!}
                                template="ActionGreen"
                                className="w-full justify-center"
                            />
                            <ButtonBase
                                disabled={data.actionScan === ActionScanRFIDType.SCANNING}
                                onClick={onReScan}
                                label={t("re_scan")!}
                                template="ActionGreenOutline"
                                className="w-full justify-center"
                            />
                        </div>
                    }
                    {dataPos.confirmRFID &&
                        <div className="py-4 w-full flex flex-col gap-2">
                            <ButtonBase
                                disabled={data.actionScan === ActionScanRFIDType.SCANNING}
                                onClick={onPaymentAuto}
                                label={t("done")!}
                                template="ActionGreen"
                                className="w-full justify-center"
                            />
                        </div>
                    }
                </>
            }
        </div>
        <ModalNotiFyWarning
            icon="warning"
            onCloseModal={setOpenWarning}
            isOpenModal={openWarning}
            onCancel={() => setOpenWarning(false)}
            onConfirm={() => setOpenWarning(false)}
            message={t(message)}
        />

        <div className="fixed top-0 left-[200%]">
            <PrintPosTemplate
                dataBill={dataBill}
                componentRef={componentPrintRef}
            />
        </div>

        <CreateOrderProductInPosContextProvider type={ORDER_TYPE.TYPE_POS}>
            <ModalPlacingOrder
                isOpenModal={openModal}
                onOpneModal={(value) =>
                    setOpenModal(value)
                }
                product={data.products} />
        </CreateOrderProductInPosContextProvider>
        <ModalConfirmRFID ref={openConfirmRef}
            onConfirmRFID={() => {
                dataPos.confirmRFID = true;
            }}
        />
    </div>

})
