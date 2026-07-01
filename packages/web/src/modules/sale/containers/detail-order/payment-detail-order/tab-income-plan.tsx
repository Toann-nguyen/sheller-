import { Modal } from "antd"
import classNames from "classnames"
import { CURRENCY_MONEY, ROLE } from "core-assets"
import { checkPermissionRole, currencyFormat } from "core-common"
import { BillType, InCommingPlanModel } from "core-model"
import { CreateReceiptBillProvider, OrderCreateBillV3Provider, WarehosuePrintBillProvider, useProcessingDetailOrderV3Context } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { ModalAddIncomePlanOrderV3 } from "src/modules/order/containers/processing/modal-add-income-plan-order-v3/modal-add-income-plan-order-v3"
import { ButtonBase, IconBase } from "web-components"
import { CreateBillModalV3 } from "../../modal-create-bill-v3/create-bill-modal-v3"
const { confirm } = Modal;

export const TabIncomePlan = observer(() => {
    const [t,] = useTranslation("sale-order-detail")
    const [tAccountant,] = useTranslation("accountant", { keyPrefix: "list" });
    const { data, onRefreshPayment } = useProcessingDetailOrderV3Context();
    const modalCreateBillRef = useRef<any>();
    const [activeModal, setActiveModdel] = useState(false)
    const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)

    return <div className=" w-full ">
        <div className=" w-full flex flex-row justify-between border-b border-gray-100 py-2 px-3">
            <div className=" rounded px-2 items-center border w-[400px] flex h-9 flex-row space-x-2">
                <IconBase icon="search-outline" size={"20px"} />
                <input
                    placeholder={t("search_bill")!}
                    className=" w-full  h-full outline-none" type="text" />
            </div>
            {/* {data?.income_plan && data?.income_plan?.length > 0 && isAccountant && <ButtonBase
                size="small"
                label={t("conllect_money") || ""}
                template="ActionBlueOutline"
                onClick={() => modalCreateBillRef.current.open()}
            />} */}
        </div>
        <div className="flex flex-row w-full h-[44px] flex-none border-b border-gray-100 items-center text-lmd text-gray-700">
            <div className="px-3 flex-1 flex ">{tAccountant("status")}</div>
            <div className="px-3 flex-1 flex">{tAccountant("overdue")}</div>
            <div className="px-3 flex-1 flex">{tAccountant("payment_due_date")}</div>
            <div className="px-3 flex-1 flex">{tAccountant("finish_day")}</div>
            <div className="px-3 flex-1 flex">{tAccountant("amount")}</div>
        </div>

        {data?.income_plan && data?.income_plan?.length > 0 && <div className="h-[132px] overflow-y-auto">
            {data?.income_plan!.map((item, index) =>
                <ItemBill item={item} key={index} />)}
        </div>}
        {/* {data?.income_plan && data?.income_plan?.length > 0 && <div className="h-[44px] flex items-center border-t px-3 gap-2">
            <IconBase icon="add-outline" size={14} />
            <button
                onClick={() => setActiveModdel(true)}
                className="text-blue-400">{t("add_planning")}</button>
        </div>
        } */}
        {data?.income_plan?.length === 0 && <div className="flex flex-col gap-2 justify-center items-center h-[200px]">
            <span>{t("missing_order")}</span>
            <ButtonBase
                size="small"
                label={t("add_planning") || ""}
                template="ActionBlueOutline"
                onClick={() => setActiveModdel(true)}
            />
        </div>}
        <ModalAddIncomePlanOrderV3
            openModal={activeModal}
            onCloseModal={(value) => setActiveModdel(value)}
        />
        <WarehosuePrintBillProvider>
            <CreateReceiptBillProvider>
                <OrderCreateBillV3Provider order={data}>
                    <CreateBillModalV3 ref={modalCreateBillRef} order={data} onRefreshLoading={onRefreshPayment} />
                </OrderCreateBillV3Provider>
            </CreateReceiptBillProvider>
        </WarehosuePrintBillProvider>
    </div >
})


interface ItemProps {
    item: InCommingPlanModel
    onReject?: (bill: InCommingPlanModel) => void
}

const ItemBill = observer(({ item, onReject }: ItemProps) => {
    const [t] = useTranslation("sale-order-detail");
    const [tAccountant,] = useTranslation("accountant", { keyPrefix: "list" });
    const [isOpen, setOpen] = useState<boolean>(false)

    const renderStatus = () => {
        if (item.status === BillType.NOT_YET_DONE) {
            return <div className="px-2 h-6 rounded-full bg-yellow-100 flex flex-row items-center">
                <span className='text-lmd text-yellow-400'>{tAccountant('not_yet_done')}</span>
            </div>
        }
        if (item.status === BillType.OVERDUE) {
            return <div className="px-2 h-6 rounded-full bg-red-100 flex flex-row items-center">
                <span className='text-lmd text-red-300'>{tAccountant('overdue')}</span>
            </div>
        }
        if (item.status === BillType.RECONCILIATION) {
            return <div className="px-2 h-6 rounded-full bg-blue-50 flex flex-row items-center">
                <span className='text-lmd text-blue-600'>{tAccountant('reconciliation')}</span>
            </div>
        }

        if (item.status === BillType.RECONFIRM) {
            return <div className="px-2 h-6 rounded-full bg-purple-50 flex flex-row items-center">
                <span className='text-lmd text-purple-300'>{tAccountant('reconfirm')}</span>
            </div>
        }
        if (item.status === BillType.FAIL) {
            return <div className="px-2 h-6 rounded-full bg-orange-50 flex flex-row items-center">
                <span className='text-lmd text-orange-300'>{tAccountant('fail')}</span>
            </div>
        }
        if (item.status === BillType.DONE) {
            return <div className="px-2 h-6 rounded-full bg-green-50 flex flex-row items-center">
                <span className='text-lmd text-green-600'>{tAccountant('done')}</span>
            </div>
        }

        return null;
    }

    const renderOverdue = () => {
        if (item.status === BillType.DONE) {
            let numDays = moment(item.expected_date).diff(moment(item.finish_day), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("date").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span>{0} {t("date").toLocaleLowerCase()}</span>
            }
        } else {
            let numDays = moment(item.expected_date).diff(moment(), 'days')
            if (numDays < 0) {
                return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("date").toLocaleLowerCase()}</span>
            }
            if (numDays >= 0) {
                return <span>{0} {t("date").toLocaleLowerCase()}</span>
            }
        }
        return null;
    }


    return <div className="flex flex-row w-full h-[44px] flex-none border-b border-gray-100 items-center text-lmd text-gray-700">
        <div className="px-3 flex-1 flex "> {renderStatus()}</div>
        <div className="px-3 flex-1 flex ">{renderOverdue()}</div>
        <div className="px-3 flex-1 flex">{item?.expected_date ? moment(item?.expected_date).format("DD/MM/YYYY") : undefined}</div>
        <div className="px-3 flex-1 flex">{item?.finish_day ? moment(item?.finish_day).format("DD/MM/YYYY") : undefined}</div>
        <div className="px-3 flex-1 flex">{currencyFormat(Number(item?.expected_amount))} {CURRENCY_MONEY.VND}</div>
    </div >
})
