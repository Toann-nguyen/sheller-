import { Dropdown } from "antd"
import classNames from "classnames"
import { currencyFormat, currencyFormatToInt } from "core-common"
import { useCreatePackingWarehousesContext } from "core-modules"
import { PackingPackageModel, PackingStatus } from "core-server"
import { observer } from "mobx-react"
import { useReducer, useState } from "react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { CheckBox, CollapseExtend, IconBase } from "web-components"
import { ItemProductStep4 } from "./item-step/item-product-step-4"

interface IProps {
  item: PackingPackageModel
}

export const ItemOrderInPackingStep4 = observer(({ item }: IProps) => {
  const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
  const { data, templateData } = useCreatePackingWarehousesContext()
  const [isOpen, setOpen] = useState<boolean>(false);
  let orderDetail = data.order_selected.find(x => x.id == item.order_id)
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const [isSelectTemplate, setSelectTemplate] = useState<boolean>(false);
  const dataPackingStatus = [
    {
      key: PackingStatus.STATUS_NEW,
      label: t("no_packing")
    },
    {
      key: PackingStatus.STATUS_IN_PROGRESS,
      label: t("in_packing")
    },
    {
      key: PackingStatus.STATUS_COMPLETED,
      label: t("packed")
    },
    {
      key: PackingStatus.STATUS_CANCELED,
      label: t("reject_package")
    },
  ]

  const onSelectTemplate = (obj) => {
    item.config = {
      id_template: obj.id,
      name: obj.name,
      specifications: obj.specification,
      material: obj.material,
      height: obj.height,
      width: obj.width,
      long: obj.long,
      note: obj.note,
    }
    setSelectTemplate(false);
  }

  const renderTemplate = () => {
    return <div className="h-[300px] bg-white border flex flex-col overflow-y-auto">
      {templateData.map((obj, i) =>
        <button key={i}
          onClick={() => onSelectTemplate(obj)}
          className="w-full flex flex-row items-center px-3 border-b py-1 justify-between">
          <span className="w-1/2 text-left line-clamp-1">{obj?.name}</span>
          <span className="w-1/2 line-clamp-1 text-right text-gray-700 text-xs">{obj?.specification?.name}, {obj?.material?.name}, {obj?.long}x{obj?.width}x{obj?.height} (mm)</span>
        </button>
      )}
    </div>
  }

  return <div className="w-full">
    <button className="flex flex-row w-full border-b items-center"
      onClick={() => { setOpen(!isOpen) }}
    >
      <CheckBox checked={item.selected} onChange={(value, e) => {
        item.selected = !item.selected
        forceUpdate();
        e.stopPropagation();
      }} />
      <div className="flex flex-row items-center  space-x-2 w-3/12">
        <Barcode value={item.code!} displayValue={false} width={0.5} height={37} />
        <div className="flex flex-col items-start">
          <span className="text-lmd font-medium text-black">{item.code}</span>
          <span className="text-xs text-gray-700">{t("order")}: {orderDetail?.code}</span>
        </div>
      </div>
      <div className="w-3/12 flex flex-col items-start" onClick={(e) => e.stopPropagation()}>
        <Dropdown
          trigger={["click"]}
          dropdownRender={()=>renderTemplate()}
          open={isSelectTemplate}
          onOpenChange={(value) => setSelectTemplate(value)}
        >
          <button onClick={(e) => setSelectTemplate(true)}>
            {item.config && item.config.id_template ?
              <>
                <div>
                  <span className="font-medium">{item.config?.name}</span>
                  <IconBase icon="arrowdown" size={16} />
                </div>
                <span className="text-xs text-gray-700">{item.config?.specifications?.name}, {item.config?.material?.name}</span>
              </>
              :
              <div>
                <span>{t("no_form_close")}</span>
                <IconBase icon="arrowdown" size={16} />
              </div>
            }
          </button>
        </Dropdown>
        {!item.isValidated && data.isValidation && !item.config?.id_template &&
          <span className="text-sm text-red-300"> {t("error_config_pack")}</span>
        }
      </div>
      <div className="flex flex-row items-center space-x-8 w-3/12">
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-xs">{t("long")} (mm)</span>
          <span>{item.config?.long || 0}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-xs">{t("width")} (mm)</span>
          <span>{item.config?.width || 0}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="text-gray-500 text-xs">{t("height")} (mm)</span>
          <span>{item.config?.height || 0}</span>
        </div>
        <div className="flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
          <span className="text-gray-500 text-xs">{t("weight")} (g)</span>
          <input className={classNames("focus:outline-none border-b w-14 text-right",
            { "border-red-400 text-red-400": !item.isValidated && !item.config?.weight && data.isValidation })}
            value={currencyFormat(item.config?.weight) || 0}
            onChange={(e) => {
              if (!isNaN(Number(e.target.value))) {
                item.config!.weight = currencyFormatToInt(e.target.value)
              } else {
                item.config!.weight = 0;
              }
              e.stopPropagation();
              forceUpdate();

            }}
          />
        </div>
      </div>
      <div className="w-2/12 flex flex-col items-center " onClick={(e) => e.stopPropagation()} >
        <Dropdown
          trigger={["click"]}
          menu={{
            items: dataPackingStatus.filter(x => x.key != item.packing_status),
            onClick: (menu) => {
              console.log('menu', menu)
              item.packing_status = Number(menu.key)
              forceUpdate();
            }
          }}
        >
          <button className={classNames("rounded-full py-1 px-3 ",
            { "bg-gray-100 text-black": item.packing_status === PackingStatus.STATUS_NEW },
            { "bg-red-50 text-orange-400": item.packing_status === PackingStatus.STATUS_IN_PROGRESS },
            { "bg-green-50 text-green-500": item.packing_status === PackingStatus.STATUS_COMPLETED },
            { "bg-red-400 text-white": item.packing_status === PackingStatus.STATUS_CANCELED },
          )}>
            <span>{dataPackingStatus.find(x => x.key === item.packing_status)?.label}</span>
          </button>
        </Dropdown>
        {!item.isValidated && data.isValidation && item.packing_status != PackingStatus.STATUS_COMPLETED &&
          <span className="text-sm text-red-300"> {t("error_packing_status")}</span>
        }
      </div>
      <div className="w-1/12">

      </div>
    </button>
    <CollapseExtend isOpen={isOpen}>
      {item.products?.map((obj, i) =>
        <ItemProductStep4 obj={obj} key={i} />
      )}
    </CollapseExtend>
  </div >
})