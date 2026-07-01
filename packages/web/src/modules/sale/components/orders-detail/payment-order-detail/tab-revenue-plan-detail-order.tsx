import { Modal } from "antd"
import classNames from "classnames"
import { ROLE } from "core-assets"
import { checkPermissionRole, currencyFormat } from "core-common"
import { BillType, InCommingPlanModel } from "core-model"
import { useSaleOrdersContext } from "core-modules"
import { VIEW_ORDER_TYPE } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { ModalOrderV3Detail } from "src/modules/sale/containers/detail-order/modal-order-v3-detail/modal-order-v3-detail"
import { ButtonBase, IconBase } from "web-components"
const { confirm } = Modal;

export const TabRevenuePlanDetailOrder = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" });
  const { viewType, itemView } = useSaleOrdersContext();
  const modalCreateBillRef = useRef<any>();
  const [activeModal, setActiveModdel] = useState(false)
  const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)


  return <div className=" w-full ">
    <div className=" w-full flex flex-row justify-between border-b border-gray-100 py-2 px-3">
      {/* {itemView?.income_plan && itemView?.income_plan?.length > 0 && isAccountant &&
        <ButtonBase
          size="small"
          label={t("conllect_money") || ""}
          template="ActionBlueOutline"
          onClick={() => modalCreateBillRef.current.open()}
        />} */}
    </div>
    <div className="flex flex-row w-full h-[36px] flex-none border-b items-center text-lmd text-gray-700 font-medium">
      <div className="px-3 flex-1 flex ">{t("status")}</div>
      <div className="px-3 flex-1 flex">{t("overdue")}</div>
      <div className="px-3 flex-1 flex">{t("payment_due_date")}</div>
      <div className="px-3 flex-1 flex">{t("finish_day")}</div>
      <div className="px-3 flex-1 flex">{t("receivables")}</div>
    </div>

    {itemView?.income_plan && itemView?.income_plan?.length > 0 && <div className="w-full h-full">
      {itemView?.income_plan!.map((item, index) =>
        <ItemBill item={item} key={index} />)}
    </div>}
    {itemView?.income_plan && itemView?.income_plan?.length > 0 && viewType === VIEW_ORDER_TYPE.SALE_ORDER && <div className="flex items-center px-3 py-2 gap-1.5 text-blue-400">
      <IconBase icon="add-outline" size={14} color={"currentColor"} />
      <button
        onClick={() => setActiveModdel(true)}
        className="">{t("add_plan")}</button>
    </div>
    }
    {(!itemView?.income_plan || itemView?.income_plan?.length === 0) && <div className="flex flex-col gap-2 justify-center items-center h-[200px]">
      <span className="text-gray-500 font-medium text-lmd">{t("missing_order")}</span>
      {viewType === VIEW_ORDER_TYPE.SALE_ORDER && <ButtonBase
        size="small"
        label={t("add_plan") || ""}
        template="ActionBlueOutline"
        onClick={() => setActiveModdel(true)}
      />}
    </div>}
    {viewType === VIEW_ORDER_TYPE.SALE_ORDER && <>
      <ModalOrderV3Detail
        openModal={activeModal}
        onCloseModal={(value) => setActiveModdel(value)}
        data={itemView}
      />
    </>}
  </div >
})


interface ItemProps {
  item: InCommingPlanModel
  onReject?: (bill: InCommingPlanModel) => void
}

const ItemBill = observer(({ item, onReject }: ItemProps) => {
  const [t,] = useTranslation("order", { keyPrefix: "order_detail" });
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
          return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
      }
      if (numDays >= 0) {
          return <span>{0} {t("day").toLocaleLowerCase()}</span>
      }
  } else if (item.status === BillType.NOT_YET_DONE || item.status === BillType.OVERDUE) {
      let numDays = moment(item.expected_date).diff(moment(), 'days')
      if (numDays < 0) {
          return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
      }
      if (numDays >= 0) {
          return <span>{0} {t("day").toLocaleLowerCase()}</span>
      }
  } else {
      let numDays = moment(item.expected_date).diff(moment(item?.sales_receipt_at ?? moment()), 'days')
      if (numDays < 0) {
          return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("day").toLocaleLowerCase()}</span>
      }
      if (numDays >= 0) {
          return <span>{0} {t("day").toLocaleLowerCase()}</span>
      }
  }
    return null;
  }


  return <div className="flex flex-row w-full h-[36px] flex-none border-b border-gray-100 items-center text-lmd text-gray-700">
    <div className="px-3 flex-1 flex "> {renderStatus()}</div>
    <div className="px-3 flex-1 flex ">{renderOverdue()}</div>
    <div className="px-3 flex-1 flex">{item.expected_date ? moment(item.expected_date).format("DD/MM/YYYY") : undefined}</div>
    <div className="px-3 flex-1 flex">{item.finish_day ? moment(item.finish_day).format("DD/MM/YYYY") : undefined}</div>
    <div className="px-3 flex-1 flex">{currencyFormat(Number(item.expected_amount))}</div>
  </div >
})
