import classNames from "classnames";
import { TaskModel } from "core-model";
import { TaskAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Loading } from "web-components";

interface IProps {
  orderId?: Number;
}

export const TaskListOrderWarehouse = observer(({ orderId }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const [isFetching, setFetching] = useState(false);
  const [data, setData] = useState<TaskModel[]>([]);
  useMemo(async () => {
    if (orderId) {
      try {
        await setFetching(true)
        let params = {
          object_id: orderId,
          object_type: 1 //1.Đơn hàng, 2.Kho
        }
        let res = await TaskAPI.getTasks(params)
        if (res?.Status) {
          setData([...res?.Data?.data])
        }
      } catch {
        console.log("GET API TASK ORDER FAIL!!!")
      } finally {
        await setFetching(false)
      }
    }
  }, [orderId])
  return <div className="max-h-[324px] overflow-y-auto">
    {(!isFetching && data?.length > 0) && data?.map((item, index) => (
      <div key={index} className="w-full flex flex-col">
        <div className={classNames("h-[54px] w-full flex flex-col py-2.5 px-3 gap-1 text-lmd text-gray-700 border-b border-gray-100 hover:bg-gray-50",
          { "border-t": index === 0 }
        )}>
          <span className="font-medium line-clamp-1">#{item?.id} {item?.subject}</span>
          <div className="flex items-center justify-between text-lxs text-gray-500">
            <span>{t('vested')}: {item?.assigned ? item?.assigned?.fullname : "---"}</span>
            <span>{t('completion_deadline')}: {item?.due_date ? moment(item?.due_date)?.format("HH:mm DD/MM/YYY") : "---"}</span>
          </div>

        </div>
      </div>
    ))}
    {isFetching && <div className="h-[216px] w-full flex items-center justify-center">
      <Loading />
    </div>
    }
    {(!isFetching && data?.length === 0) && <div></div>}
  </div>
})
