import { Tooltip } from "antd";
import { ITASK_INFO } from "core-server";
import React from "react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
  taskInfo?: ITASK_INFO[];
  isWarehouse?: boolean;
}

export const ListActionProcessingOrder = ({ taskInfo, isWarehouse }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "item_order" });
  // isWarehouse để kiểm tra, nếu là xử lý đơn hàng trong kho thì ẩn 1 số Icon đi

  console.log("TASKKKK", taskInfo)

  const listOrderProcessingIcons = [
    {
      id: 1,
      key: "deposit-outline",
      label: t("check_COD_with_DVVC"),
      type: "payment_action"
    },
    {
      id: 2,
      key: "vat",
      label: t("request_a_vat_invoice"),
      type: "payment_action"
    },
    {
      id: 3,
      key: "card-outline",
      label: t("check_account"),
      type: "payment_action"
    },
    {
      id: 1,
      key: "sorting-outline",
      label: t("check_goods"),
      type: "warehouse_action"
    },
    {
      id: 2,
      key: "packing-outline",
      label: t("packing"),
      type: "warehouse_action"
    },
    {
      id: 3,
      key: "export-outline",
      label: t("export_warehouse"),
      type: "warehouse_action"
    },
    {
      id: 4,
      key: "note-outline",
      label: t("attach_notes_to_the_package"),
      type: "warehouse_action"
    },
    {
      id: 5,
      key: "storehouse-outline",
      label: t("delivery_at_warehouse"),
      type: "warehouse_action"
    },
    {
      id: 1,
      key: "delivery-outline",
      label: t("hand_over_to_the_transport_unit"),
      type: "shipping_action"
    },
    {
      id: 2,
      key: "lastupdate-outline",
      label: t("shipping_control"),
      type: "shipping_action"
    },
    {
      id: 3,
      key: "returnproduct-outline",
      label: t("check_returned_goods"),
      type: "shipping_action"
    }
  ];

  return (
    <div className="flex gap-2 items-center justify-between">
      {isWarehouse && listOrderProcessingIcons?.filter(it => it.type !== "payment_action")?.map((item, index) => (
        <React.Fragment key={index}>
          <OrderProcessingItem item={item} task_info={taskInfo} />
        </React.Fragment>
      ))}
      {!isWarehouse && listOrderProcessingIcons?.map((item, index) => (
        <React.Fragment key={index}>
          <OrderProcessingItem item={item} task_info={taskInfo} />
          {index === 2 && <div className="w-[1px] h-8 flex-none border-r border-gray-200"></div>}
        </React.Fragment>
      ))}
    </div>
  );
};

interface IProps2 {
  item?: any;
  task_info?: ITASK_INFO[]
}

const OrderProcessingItem = ({ item, task_info }: IProps2) => {
  // Tìm thông tin tương ứng với icon

  const getColorByStatus = (status: string) => {
    switch (status) {
      case 'disable':
        return {
          textColor: 'text-gray-300',
          bgColor: 'bg-gray-50'
        };
      case 'inprogress':
        return {
          textColor: 'text-orange-400',
          bgColor: 'bg-orange-50'
        };
      case 'new':
        return {
          textColor: 'text-blue-600',
          bgColor: 'bg-blue-50'
        };
      case 'done':
        return {
          textColor: 'text-green-500',
          bgColor: 'bg-green-50'
        };
      default:
        return {
          textColor: 'text-gray-500',
          bgColor: 'bg-gray-50'
        };
    }
  };
  const task = task_info?.find(t => t.type === item.type && t.action === item.id);

  const status = task ? task?.status : 'none';
  const { textColor, bgColor } = getColorByStatus(status);

  return (
    <div>
      <Tooltip title={item.label} placement="bottom">
        <div className={`h-8 w-8 flex flex-none items-center justify-center rounded-full cursor-pointer ${bgColor} ${textColor}`}>
          <IconBase icon={item.key} size={20} color={"currentColor"} />
        </div>
      </Tooltip>
    </div>
  );
};
