import { CURRENCY_MONEY, ROLE } from "core-assets"
import { checkPermissionRole, currencyFormat } from "core-common"
import { ReceiptPrintTemplateModal } from "core-model"
import { CreateReceiptBillProvider, OrderCreateBillV3Provider, WarehosuePrintBillProvider, useProcessingDetailOrderV3Context } from "core-modules"
import { IBill } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useMemo, useRef } from "react"
import { useTranslation } from "react-i18next"
import { ModalPreviewReceipt } from "src/modules/accountant/containers/revenue/list/planning-receip-tbill/modal-preview-receipt/modal-preview-receipt"
import { Colors } from "web-assets"
import { ButtonBase, IconBase } from "web-components"
import { CreateBillModalV3 } from "../../modal-create-bill-v3/create-bill-modal-v3"

export const TabBill = observer(() => {
    const [t,] = useTranslation("sale-order-detail")
    const { data, onRefreshPayment } = useProcessingDetailOrderV3Context();
    const modalCreateBillRef = useRef<any>();
    const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)

    return <div className=" w-full ">
        <div className=" w-full flex flex-row justify-between px-3 py-2 border-b border-gray-100">
            <div className=" rounded px-2 items-center border w-[400px] h-9 flex flex-row space-x-2 ">
                <IconBase icon="search-outline" size={"20px"} />
                <input
                    placeholder={t("search_bill")!}
                    className=" w-full  h-full outline-none" type="text" />
            </div>
        </div>

        {data?.income && data?.income.length > 0 && data?.income?.map((item, index) =>
            <ItemBill item={item} key={index} />)}
        {/* {[1, 2, 3].map((item, index) =>
            <ItemBill item={item} key={index} />)} */}
        {data?.income?.length === 0 && <div className="flex flex-col gap-2 justify-center items-center h-[200px]">
            <span>{t("no_bill")}</span>
            {isAccountant && <ButtonBase
                size="small"
                label={t("conllect_money") || ""}
                template="ActionBlueOutline"
                onClick={() => modalCreateBillRef.current.open()}
            />}
        </div>}


        <WarehosuePrintBillProvider>
            <CreateReceiptBillProvider>
                <OrderCreateBillV3Provider order={data}>
                    <CreateBillModalV3 ref={modalCreateBillRef} order={data} onRefreshLoading={onRefreshPayment} />
                </OrderCreateBillV3Provider>
            </CreateReceiptBillProvider>
        </WarehosuePrintBillProvider>
    </div>
})


interface ItemProps {
    item: IBill | any
    onReject?: (bill: IBill) => void
}

const ItemBill = observer(({ item, onReject }: ItemProps) => {
    const [t,] = useTranslation("sale-order-detail");
    const modalPreviewRef = useRef<any>()

    let dataPrint = useMemo(() => {
        let data: ReceiptPrintTemplateModal = {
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
        }
        return data
    }, [JSON.stringify(item)])


    return (
        <div className=" hover:shadow-md group2 items-center py-2.5 px-3 border-b justify-between w-full flex flex-row">
            <div className=" gap-y-1 flex flex-col">
                <div className=" pt-1 flex flex-row space-x-2">
                    <span className="font-medium">{"PTT89123482913982"}</span>
                    <span style={{ color: item.status === 1 ? Colors.orange[400] : item.status === 3 ? Colors.red[400] : Colors.blue[400] }}>{item.status === 2 ? item.confirmation_status_title : item.status_title}</span>
                </div>
                <span className=" text-gray-700 text-lxs"> {t("income_date")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
                <span className=" text-gray-700 text-lxs"> {item.title}</span>
                <span className=" text-blue-700 text-lxs"> {item.reason}</span>
            </div>
            {/* 
            <ButtonBase
                className="group2-hover:visible group2-focus-within:visible invisible"
                label={t("deital_bill")!}
                template="ActionBlueOutline"
                onClick={() => {
                    modalPreviewRef.current.open()
                }}
                size="xs"
            /> */}

            <div className=" w-[300px] flex flex-row items-center justify-end ">
                <span className=" font-medium">{currencyFormat(item.amount)} {CURRENCY_MONEY.VND} </span>
            </div>
            <ModalPreviewReceipt dataBill={dataPrint} ref={modalPreviewRef} />

            {/* {isOpen &&
            <Modal
                className="collected-money" open={isOpen} footer title={null} closable={false} >
                <ModalCollectedMoney
                    bill={item}
                    isOpen={isOpen}
                    onCloseModal={(value) => setOpen(value)} />
            </Modal>
        } */}
        </div>

    )
})