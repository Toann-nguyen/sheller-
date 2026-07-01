import { Spin } from "antd";
import classNames from "classnames";
import { QuantityProductWarehouseModel } from "core-model";
import { ListWareHouseAssignOrderModalType, ListWareHousesModalContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase } from "web-components";
import { DropdownSettingProcessingWarehouse } from "./dropdown-setting-processing-warehouse";

interface IProps {
  setItemWarehouse: (item: any) => void
  itemWarehouse: any
  itemSelected?: any;
}
export const ListProcessingWarehouse = observer(({ itemSelected, setItemWarehouse, itemWarehouse }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
  const { listData, loading } = useContext(ListWareHousesModalContext) as ListWareHouseAssignOrderModalType;
  const [isDisplay, setDisplay] = useState<Number[]>([1, 2, 3, 4]);

  console.log("LIST DATA", listData)

  return (
    <>
      <div className="h-[44px] flex items-center justify-between px-4 border-b border-gray-100">
        <span className="text-llg text-gray-900 font-medium">{t('select_processing_warehouse')}: </span>
        {/* <span>Phan trang</span> */}
      </div>
      <div className="h-10 flex items-center px-4 justify-between text-lmd text-gray-500 border-b border-gray-100">
        <div className="flex items-end gap-1">
          <IconBase icon="location-outline" size={16} color="currentColor" />
          <span>{t('city')}:</span>
        </div>

        <div className="flex items-center gap-1">
          <DropdownSettingProcessingWarehouse isDisplay={isDisplay} setDisplay={setDisplay} />
          {/* <ButtonIcon
            icon="filter-outline"
            size={"xxs"}
            color="currentColor"
            className="hover:text-blue-400 h-7 w-7 flex-none"
          /> */}
        </div>
      </div>
      <div className="w-full overflow-x-auto flex">
        {loading && <div className="h-[412px] w-full flex items-center justify-center">
          <Spin />
        </div>}
        {(!loading && listData?.length > 0) && listData?.map((item, index) => (
          <ItemProcessingWarehouse
            item={item}
            isDisplay={isDisplay}
            setDisplay={setDisplay}
            itemWarehouse={itemWarehouse}
            setItemWarehouse={setItemWarehouse}
            itemSelected={itemSelected}
          />
        ))}
        {(!loading && listData?.length === 0) && <div className="h-[412px] w-full flex flex-col gap-1 items-center justify-center text-gray-500 text-lmd">
          <IconBase icon="storehouse-outline" size={'80px'} color="currentColor" />
          <span>{t('there_are_currently_no_warehouse')}</span>
        </div>}

      </div>

    </>
  )
});


interface IProps2 {
  isDisplay: Number[];
  setDisplay: (value: Number[]) => void;
  item: QuantityProductWarehouseModel;
  setItemWarehouse: (item: any) => void;
  itemWarehouse: any;
  itemSelected: any;
}

const ItemProcessingWarehouse = ({ isDisplay, setDisplay, item, itemWarehouse, setItemWarehouse, itemSelected }: IProps2) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });

  useMemo(() => {
    if (itemSelected) {
      setItemWarehouse(itemSelected)
    }
  }, [itemSelected])

  const renderQuantityByLabel = (label) => {
    switch (label) {
      case 'available':
        return <>
          {item?.qty_detail?.map(it => {
            return (
              it?.available ? it?.available?.map(it2 => (
                <span className="w-full text-center">{`${it2?.qty} ${it2?.counting_unit_name}`}</span>
              )) : <span className="w-full text-center">{t('no_have')}</span>
            )
          })}
        </>
      case 'ready':
        return <>
          {item?.qty_detail?.map(it => {
            return (
              it?.saleable ? it?.saleable?.map(it2 => (
                <span className="w-full text-center">{`${it2?.qty} ${it2?.counting_unit_name}`}</span>
              )) : <span className="w-full text-center">{t('no_have')}</span>
            )
          })}
        </>
      case 'wait_export':
        return <>
          {item?.qty_detail?.map(it => {
            return (
              it?.waiting_export ? it?.waiting_export?.map(it2 => (
                <span className="w-full text-center">{`${it2?.qty} ${it2?.counting_unit_name}`}</span>
              )) : <span className="w-full text-center">{t('no_have')}</span>
            )
          })}
        </>
      case 'coming_soon':
        return <>
          {item?.qty_detail?.map(it => {
            return (
              it?.up_coming ? it?.up_coming?.map(it2 => (
                <span className="w-full text-center">{`${it2?.qty} ${it2?.counting_unit_name}`}</span>
              )) : <span className="w-full text-center">{t('no_have')}</span>
            )
          })}
        </>
      default:
        return <span>{t('no_have')}</span>
    }
  }

  const ItemProductInWarehouse = ({ label }) => {
    return (
      <div className={classNames("flex flex-none flex-col w-[110px] border-r border-gray-100",
        { "w-[220px]": isDisplay.length === 1 },
        { "w-[110px]": isDisplay.length !== 1 }
      )}>
        <div className="w-full h-9 flex items-center justify-center border-b border-gray-100">{t(label)}</div>
        <div className="w-full min-h-[114px] p-3 flex flex-col gap-2 border-b border-gray-100">
          {renderQuantityByLabel(label)}
        </div>
      </div>
    )
  }

  const renderItemProduct = (value) => {
    switch (value) {
      case 1:
        return <ItemProductInWarehouse label={'available'} />
      case 2:
        return <ItemProductInWarehouse label={'ready'} />;
      case 3:
        return <ItemProductInWarehouse label={'wait_export'} />;
      case 4:
        return <ItemProductInWarehouse label={'coming_soon'} />;
      default:
        return <ItemProductInWarehouse label={'available'} />;
    }
  }

  return (
    <div
      onClick={() => setItemWarehouse(item)}
      className="flex flex-col hover:bg-blue-50 cursor-pointer"
    >
      <div className={`h-[58px] flex-none border-r border-b border-gray-100 relative text-gray-500 text-lmd
                 ${isDisplay.length === 1 ? "w-[220px]" : `w-[${isDisplay.length * 110}]`}`}
      >
        <div className="flex items-start gap-0.5 w-3/4">
          {itemWarehouse?.warehouse_id === item?.warehouse_id ? <ButtonIcon
            icon="verified-outline"
            size={"xxs"}
            color={Colors.green[500]}
            className="hover:text-blue-400 mt-1.5 ml-2.5 h-7 w-7 flex-none"
          /> : <ButtonIcon
            icon="round"
            size={"xxs"}
            color="currentColor"
            className="hover:text-blue-400 mt-1.5 ml-2.5 h-7 w-7 flex-none"
          />}
          <div className="flex flex-col gap-1 pt-3 ">
            <span className="line-clamp-1 font-medium text-gray-900">{item?.warehouse_info?.name?.slice(0, 30)}</span>
            <span className="line-clamp-1">{(`${item?.warehouse_info?.address}, ${item?.warehouse_info?.ward?.name}, ${item?.warehouse_info?.district?.name}, ${item?.warehouse_info?.province?.name}`)?.slice(0, 55)}</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 bg-green-50 text-green-600 rounded-[50px] px-2 py-0.5 text-lmd">{item?.warehouse_info?.warehouse_processing_order_total} {t('processing_order')?.toLocaleLowerCase()}</div>
      </div>
      <div className="flex flex-row text-lmd text-gray-700">
        {isDisplay?.map(it => (
          renderItemProduct(it)
        ))}
      </div>
    </div>

  )
}

