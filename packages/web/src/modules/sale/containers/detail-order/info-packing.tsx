import classNames from "classnames";
import { PACKING_WAREHOUSE_STATUS, WarehousePackingBillModel } from "core-model";
import { useDetailOrderContext } from "core-modules";
import { WarehouseAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, Loading } from "web-components";


interface IProps {
  orderId: number;
}
export const InfoPacking = observer(({ orderId }: IProps) => {
  const [t, i18n, ready] = useTranslation("order", { keyPrefix: "order_detail" });
  const { data, loading } = useDetailOrderContext();
  const [dataPacking, setDataPacking] = useState<WarehousePackingBillModel[]>([])
  const [isFetching, setFetching] = useState(false)

  useMemo(async () => {
    await setFetching(true)
    try {
      if (orderId) {
        let params = {
          order_id: orderId
        }
        const resApi = await WarehouseAPI.getPackingLists(params)
        if (resApi.Status) {
          setDataPacking(resApi?.Data?.data)
        }
      }
    } catch (error) {
      console.log(error)
    } finally {
      await setFetching(false)
    }
  }, [orderId])

  return <div className=" mt-3 w-full p-3 border rounded-sm">
    <div className=" flex flex-row space-x-2 text-gray-900">
      <IconBase icon="product-outline" size={20} />
      <span className="text-llg font-medium">{t("packing")}</span>
    </div>
    {(!isFetching && dataPacking?.length === 0) && (
      <div className=" text-gray-500 w-full p-3 flex items-end justify-center ">
        {t("not_info_packing")}
      </div>
    )}
    {
      (!isFetching && dataPacking?.length > 0) && (
        dataPacking?.map(item => (
          <ItemPacking item={item} />
        ))
      )
    }
    {
      isFetching &&
      <div className="w-full h-[46px] p-3 flex items-end justify-center ">
        <Loading />
      </div>
    }
  </div >
})


interface IProps2 {
  item: WarehousePackingBillModel;
}

const ItemPacking = ({ item }: IProps2) => {
  const [t] = useTranslation('warehouse-packing');

  return (
    <div key={item?.id} className="text-gray-700 w-full p-3 flex items-end justify-center ">
      <div className='flex w-1/2 flex-col'>
        <span className='font-medium text-llg text-black cursor-pointer'>{item.code}</span>
        <div className="flex flex-row flex-none w-full">
          <div className='flex flex-col w-1/2 space-y-1'>
            <div className='w-full flex flex-row items-center space-x-[6px]'>
              <IconBase icon='profile-outline' size={'16px'} />
              <span className='font-normal text-md'>
                {t('person_create')}: {item.created_by?.fullname}
              </span>
            </div>
            <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
              <IconBase icon='clock-outline' size={'16px'} />
              <span className='font-normal text-md'>
                {t('created_at')}: {moment(item?.created_at).format('DD/MM/YYYY')}
              </span>
            </div>
          </div>
          <div className="flex flex-col w-1/2 space-y-1">
            <div className='w-full flex flex-row items-center space-x-[6px]'>
              <IconBase icon='profile-outline' size={'16px'} />
              <span className='font-normal text-md'>
                {t('person_packing')}: {item.packing_by?.fullname}
              </span>
            </div>
            <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
              <IconBase icon='clock-outline' size={'16px'} />
              <span className='font-normal text-md'>
                {t('packing_term_at')}: {item?.due_date && moment(item?.due_date, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY')}
              </span>
            </div>
          </div>

        </div>
      </div>
      <div className="flex flex-row w-1/2 items-center">
        <div className="w-2/4 space-y-1 flex-col">
          <span className="font-medium text-lg text-black">{item?.warehouse?.name}</span>
          <span>{item?.warehouse?.address}</span>
        </div>
        <div className="w-1/4">
          <div className="flex-1 flex flex-row justify-center w-full">
            {/* <span className="text-blue-400 underline">{t("order")}</span> */}
          </div>
        </div>
      </div>
      <div className="w-1/4">
        <div className="flex flex-col items-center w-full">
          <span className={classNames("font-medium",
            { "text-orange-400": item.status === PACKING_WAREHOUSE_STATUS.STATUS_PACK_CONFIGURATION || item.status === PACKING_WAREHOUSE_STATUS.STATUS_PACKING || item.status === PACKING_WAREHOUSE_STATUS.STATUS_CHECKING },
            { "text-green-500": item.status === PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED },
            { "text-red-400": item.status === PACKING_WAREHOUSE_STATUS.STATUS_CANCELED },
            { "text-blue-400": item.status === PACKING_WAREHOUSE_STATUS.STATUS_NEW },
            { "text-gray-900": item.status === PACKING_WAREHOUSE_STATUS.STATUS_DRAFT },
          )}
          >{item.status_title}</span>
        </div>
      </div>
    </div>
  )
}
