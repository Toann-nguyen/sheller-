import { Dropdown, Tooltip } from "antd";
import { useCreatePackingWarehousesContext } from "core-modules";
import { ProductComBoExtends } from "core-server";
import { observer } from "mobx-react";
import { useReducer, useState } from "react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    obj: ProductComBoExtends
}
export const ItemProductStep2 = observer(({ obj }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data, templateData } = useCreatePackingWarehousesContext();
    const [isSelectTemplateChange, setSelectTemplateChange] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onSelectConfig = (template, obj: ProductComBoExtends) => {
        obj.config = {

            id_template: template.id,
            name: template.name,
            specifications: template.specification,
            material: template.material,
            width: template.width,
            height: template.height,
            long: template.long,
            note: template.notes

        }
        setSelectTemplateChange(false);
    }
   

    const renderTemplate = (obj) => {
        return <div className="h-[156px] w-[400px] bg-white border flex flex-col overflow-y-auto">
            <div className="flex justify-between px-3 py-2 border-b items-center">
                <span className="text-lmd font-medium">{t("all_form")}</span>
                <button className="text-blue-400 space-x-1">
                    <IconBase color={Colors.blue[400]} icon="add-outline" size={12} />
                    <span className="text-lxs underline">{t("form_new")}</span>
                </button>
            </div>
            {templateData.map((template, i) =>
                <button key={i}
                    onClick={() => onSelectConfig(template, obj)}
                    className="w-full flex px-3 border-b py-2 text-lxs space-x-1 hover:bg-gray-50">
                    <span className="w-1/3 text-left font-medium">{template.name}</span>
                    <span className="w-2/3 text-gray-500 text-left">{template.specification && template.specification.name}, {template.material && template.material.name}, {template.long}x{template.width}x{template.height} (mm)</span>
                </button>
            )}
        </div>
    }

    return <div className=' hover:bg-blue-50 flex flex-row items-center space-x-2  px-4 py-2 border-b border-gray-100' >
        <div className='w-1/2 flex items-start space-x-2'>
            {/* <CheckBox primary
        checked={obj.selected}
        onChange={() => {
          obj.selected = !obj.selected
          forceUpdate();
        }} /> */}
            {obj.image_ids && obj.image_ids?.length > 0 ?
                <ImageView id={obj.image_ids[0]} className="w-20 h-12 border" />
                :
                <div className="w-20 h-12 flex justify-center items-center">
                    <img src="/images/logo.png" />
                </div>
            }
            <div className="flex flex-col w-full text-left space-y-[2px]">
                <Tooltip title=''>
                    <span className='text-lmd font-medium text-black'>{obj?.name}</span>
                </Tooltip>
                <span className='text-lxs'>{t("sku")} {obj?.sku}</span>
            </div>
        </div>
        <div className=' w-1/6 items-center flex justify-center'>
            <Barcode value={obj.barcode!} fontSize={10} width={0.8} height={37} background="transparent" />
        </div>
        <div className='w-1/6 flex flex-col justify-center items-center'>
            <span className=''>{t("need_package_combo")}</span>
            <span className='text-lmd font-medium'>
                {obj.qty_product.map(p => {
                    return <div className="space-x-1">
                        <span> {p.qty} </span>
                        <span> {p.counting_unit_name} </span>
                    </div>
                })}
            </span>
        </div>
        <div className='w-1/3 flex flex-col justify-center items-center space-y-1'>
            <div className="flex flex-row items-center space-x-1">
                <span className="font-medium text-lmd">{obj.config?.name ? obj.config.name : t("no_form_close")}</span>
                {obj.config?.id_template &&
                    <button onClick={(e) => setSelectTemplateChange(true)}>
                        <span className="text-blue-400">({t("change")})</span>
                    </button>
                }
            </div>
            <Dropdown
                placement="bottom"
                trigger={["click"]}
                dropdownRender={()=>renderTemplate(obj)}
                open={isSelectTemplateChange}
                onOpenChange={(value) => setSelectTemplateChange(value)}
            >
                {obj.config?.id_template ?
                    <span className="text-lxs text-gray-500">{obj.config.specifications?.name}, {obj.config.material?.name}</span>
                    :
                    <button onClick={(e) => {
                        setSelectTemplateChange(true)
                        e.stopPropagation();
                    }} className="font-lxs text-blue-400 ">{t("choose_form")}</button>
                }
            </Dropdown>
            {!obj.isValidated && data.isValidation && !obj.config?.id_template &&
                <span className="text-sm text-red-300"> {t("error_config_pack")}</span>
            }
        </div>
        <div className="w-1/5 flex-none flex space-x-10 justify-center">
            <div className="flex flex-col items-center">
                <span className="text-lxs text-gray-500">{t("long")} (mm)</span>
                <span>{obj.config?.long || t("NA")}</span>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-lxs text-gray-500">{t("width")} (mm)</span>
                <span>{obj.config?.width || t("NA")}</span>
            </div>
            <div className="flex flex-col items-center">
                <span className="text-lxs text-gray-500">{t("height")} (mm)</span>
                <span>{obj.config?.height || t("NA")}</span>
            </div>
        </div>

    </div>
})