import { Dropdown } from "antd";
import classNames from "classnames";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { PACKING_WAREHOUSE_STATUS } from "core-model";
import { useManagementPackingWarehousesContext } from "core-modules";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase } from "web-components";

interface IProps {
  item: any;
  context?: any;
}

export const ItemPackingWarehouse = ({ item, context }: IProps) => {
  const [t] = useTranslation('warehouse-packing');
  const { setItemUpdate, setCreateOrUpdate } = useManagementPackingWarehousesContext()

  const menus = []

  return <div className=' flex flex-row group px-3 py-2 group2 hover:bg-gray-50 w-full relative'>
    <div className='flex w-1/2 flex-col'>
      <span onClick={() => {
        if (item.status === PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED) {
          return window.open("/warehouses/packing/" + item.id, '_blank')
        }
        return null

      }}
        className='font-medium text-llg text-black cursor-pointer'>{item.code}</span>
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
        <span className="font-medium text-lg text-black">{item.warehouse.name}</span>
        <span>{item.warehouse?.address}</span>
      </div>
      <div className="w-1/4">
        <div className="flex-1 flex flex-row justify-center w-full">
          {/* <span className="text-blue-400 underline">{t("order")}</span> */}
        </div>
      </div>
      <div className=" flex flex-row justify-center w-1/4">
        {checkPermission(GroupCodeKey.packing_list)?.find(x => x === PermissionShortKey.update)
          && item.status !== PACKING_WAREHOUSE_STATUS.STATUS_CANCELED &&
          item.status !== PACKING_WAREHOUSE_STATUS.STATUS_COMPLETED &&
          <button className="flex flex-row space-x-2 items-center border border-blue-600 rounded-[2px] px-3 py-2
                group2-hover:visible group2-focus-within:visible invisible"
            onClick={(e) => {
              setItemUpdate(item);
              setCreateOrUpdate(true)
              e.stopPropagation()
            }}
          >
            <IconBase icon="reload1-outline" size={16} color={Colors.blue[600]} />
            <span className="text-lmd font-medium text-blue-600">{t('edit')}</span>
          </button>
        }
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
      {/* <div className="flex flex-col items-end justify-between w-1/10">
        <ButtonIcon icon='delete-outline' size='medium' color={Colors.gray[400]} />
      </div> */}
    </div>
    <div className="absolute top-0 right-1">
      <Dropdown
        trigger={["click"]}
        menu={{
          items: menus,
          selectable: true,
          onClick: ({ key, domEvent }) => {
            // onSelectType(key, item)
            domEvent.stopPropagation();
          }
        }}
      >
        <ButtonIcon
          className="flex flex-col"
          icon="more-2"
          size="xs"
        />
      </Dropdown>
    </div>
  </div>
}
