import { IOrderDetailV3, WarehouseTaskAction } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { LabelOrderDetail } from "src/modules/sale/components/orders-detail/label-order-detail";
import { ItemWorkWarehouseHandling } from "src/modules/sale/components/orders-detail/warehouse-handling/item-work-warehouse-handling";
import { IconBase } from "web-components";

interface IProps {
  data?: IOrderDetailV3
}

export const WarehouseHandling = observer(({ data }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })

  const dataWarehouseCheckbox = [
    { id:  WarehouseTaskAction.CHECK, label: t("check"), key: 'check' },
    { id:  WarehouseTaskAction.PACKING, label: t("packing"), key: 'packing' },
    { id:  WarehouseTaskAction.EXPORT, label: t("export"), key: 'export' },
    { id:  WarehouseTaskAction.NOTES_PACKAGES, label: t("notes_packages") },
    { id:  WarehouseTaskAction.RECEIVER_WAREHOUSE, label: t("receiver_warehouse") },
  ]
  const dataPaymentCheckbox = [
    { id: 1, label: t("conlect_money_pos") },
    { id: 2, label: t("check_account") },
    { id: 3, label: t("check_COD_with_DVVC") }
  ]
  const dataShippingCheckbox = [
    { id: 1, label: t("hand_over") },
    { id: 2, label: t("check_shipping") },
    { id: 3, label: t("check_return") }
  ]

  return (
    <div>
      <LabelOrderDetail icon="producer-outline" label="warehouse_handling" />
      <div className="flex flex-col gap-2 mx-3 my-2.5 text-gray-900 text-lmd border-b-[2px] border-dashed border-gray-100">
        <div className="flex items-center gap-1 text-gray-700">
          <span>{t('reception_day')}:</span>
          <span>{data?.assign_at ? moment(data?.assign_at).format("DD/MM/YYYY") : t('no_information')}</span>
        </div>
        <div className="flex items-center gap-1 text-gray-700 pb-2.5">
          <span className="text-gray-700">{t('current_processing_warehouse')}:</span>
          <span className="font-medium">{data?.assign_to_warehouse_info?.name ? data?.assign_to_warehouse_info?.name : t('not_determined')}</span>
        </div>
      </div >
      {data?.type?.includes(1) &&
        <div className="mb-4">
          <div className="flex flex-col gap-1 mx-3 mt-2.5 mb-2 text-gray-900 text-lmd">
            <div className="flex items-center gap-1 text-gray-700">
              <span className="font-medium">{t('things_to_do')}:</span>
            </div>
          </div >
          <div className="flex items-center gap-2 px-3">
            <IconBase icon={'checkbox-outline'} size={13} color="currentColor" />
            <span className="text-md">{t("pick_up_at_warehouse")}</span>
          </div>
        </div>
      }
      {data?.type?.includes(2) && (
        <>
          <div className="flex flex-col gap-1 mx-3 my-2.5 text-gray-900 text-lmd">
            <div className="flex items-center gap-1 text-gray-700">
              <span className="font-medium">{t('things_to_do')}:</span>
            </div>
          </div >
          <div className="flex items-center gap-6 px-3 py-2 border-t border-gray-100">
            {dataWarehouseCheckbox?.slice(3)?.map(it => (
              <div className="flex items-center gap-2">
                <IconBase icon={`${data?.warehouse_action?.some(el => el === it?.id) ? 'checkbox-outline' : 'square'}`} size={13} color="currentColor" />
                <span className="text-md">{it?.label}</span>
              </div>
            ))}
          </div>
          {
            dataWarehouseCheckbox?.slice(0, 3)?.map(item => (
              <ItemWorkWarehouseHandling
                item={item}
                warehouse_action={data?.warehouse_action || []}
                order_id={data?.id}
              />
            ))
          }
        </>
      )}
    </div>
  )
})
