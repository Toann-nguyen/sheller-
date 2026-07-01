import classNames from "classnames";
import { useApprovalMiningContext } from "core-modules";
import { PROPS_MINING_APPROSAL_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const FilterDefaultApprovalMiningContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const { filter, onRefresh, setFilter } = useApprovalMiningContext()
  const [showAll, setAll] = useState(true);

  const dataFilter = [
    {
      id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL,
      label: t('approving'),
      color: Colors.yellow[100],
      colorText: Colors.yellow[400],
    },
    {
      id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_APPROVED,
      label: t('agree'),
      color: Colors.green[50],
      colorText: Colors.green[500],
    },
    {
      id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_REJECTED,
      label: t('refuse'),
      color: Colors.red[50],
      colorText: Colors.red[300],
    },
  ];

  const onSelectStatus = (item) => {
    if(filter.status?.includes(999999)){
      filter.status = []
    }
    if (filter.status?.includes(item.id)) {
      filter.status = filter.status.filter(x => x != item.id);
    } else {
      filter.status = [...filter.status || [], item.id]
    }
    if(filter.status.length == 0){
      filter.status = [999999]
    }
    onRefresh();
  }


  const onTriggerFilter = () => {
    onRefresh()
  }

  return (
    <div className='text-lmd w-full h-10 flex-none border-y border-gray-100'>
      <div className="px-3 w-full h-full flex items-center">
        <div className="flex flex-row space-x-1 items-center text-gray-500 mr-2">
          <IconBase icon="diamond-outline" size={"12px"} color={Colors.gray[500]} />
          <span>{t("status")}:</span>
        </div>
        <div className='flex flex-row items-center space-x-2'>
          {dataFilter.map((item, index) => (
            <button
              key={index}
              className={classNames(
                'flex items-center justify-center py-1 px-[10px] rounded-full',
                { 'bg-gray-100 ': !filter!.status?.includes(item.id) },
              )}
              style={filter?.status?.includes(item.id) ? { backgroundColor: item.color, color: item.colorText } : {}}

              onClick={() => {
                onSelectStatus(item)
              }}
            >
              <span
                className={classNames(
                  'text-lmd text-blue-600',
                  { 'text-gray-500': !filter!.status?.includes(item.id) },
                )}
                style={filter?.status?.includes(item.id) ? { color: item.colorText } : {}}

              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
});
