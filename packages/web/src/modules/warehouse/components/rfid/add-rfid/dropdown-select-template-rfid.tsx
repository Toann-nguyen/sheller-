import { Dropdown } from "antd";
import { useCreateRFIDContext } from "core-modules";
import { WarehouseAPI } from "core-server";
import { dataRFIDMaterial } from "core/src/based/servers/params/create-rfid.param";
import { observer } from "mobx-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ModalTemplateRFID } from "./modal-template-rfid/modal-template-rfid";

export const DropdownSelectTemplateRFID = observer(() => {
    const { data } = useCreateRFIDContext();
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const [isOpenDropdown, setOpenDropdown] = useState<boolean>(false);
    const [templates, setTemplates] = useState<any[]>([])
    const templateRef = useRef<any>();
    const getTemplate = async () => {
        let res = await WarehouseAPI.getTemplateRFID();
        if (res.Status) {
            setTemplates(res.Data.data);
        }
    }
    useEffect(() => {
        getTemplate();
    }, [])

    const onSelect = (item) => {
        data.material = Number(item.material);
        data.rfid_template_id = item.id;
        data.rfid_template_name = item.name;
        data.height = parseInt(item.height).toString();
        data.long = parseInt(item.long).toString();
        data.width = parseInt(item.width).toString();
        data.image_id = item.image_id;
        data.tag_type = Number(item.tag_type);
        data.tag = Number(item.tag);
        data.description = item.description
    }

    const onCustom = () => {
        data.rfid_template_id = undefined;
        data.rfid_template_name = undefined;
    }

    const dropdownRender = () => {
        return <div className="w-[220px] bg-white flex flex-col min-h-0 shadow-lg rounded-none">
            <div className="flex flex-col h-[250px] overflow-y-auto">
                <div onClick={() => { onCustom() }}
                    className="h-[44px] px-3 items-center flex flex-row cursor-pointer hover:bg-gray-50 border-b">
                    <span className="font-medium text-lmd">{t("custom_template")}</span>
                </div>
                {templates.length > 0 ?
                    templates.map((item, index) =>
                        <div key={index}
                            onClick={() => { onSelect(item) }}
                            className="border-b h-[44px] space-x-0 px-3 justify-center flex flex-col cursor-pointer hover:bg-gray-50">
                            <span className="font-medium text-lmd">{item.name}</span>
                            <div className="justify-between flex flex-row">
                                <span className="text-gray-500 text-lsm">
                                    {item.long}x{item.width}x{item.height}
                                </span>
                                <span className="text-lsm text-gray-500">{dataRFIDMaterial.find(x => String(x.id) === item.material) ? t(dataRFIDMaterial.find(x => String(x.id) === item.material)?.name!) : ""}</span>
                            </div>
                        </div>
                    )
                    :
                    <div>
                        <span>{t("template_not_found")}</span>
                    </div>
                }
            </div>
            <div className="flex flex-row items-center h-9 justify-between border-t">
                <div className="w-9 h-9 flex-none" />
                <div className="cursor-pointer flex flex-row items-center space-x-1"
                    onClick={() => {
                        templateRef.current?.open()
                        setOpenDropdown(false)
                    }}
                >
                    <IconBase icon="bulletedlist-outline" size={12} color={Colors.blue[400]} />
                    <span className="text-blue-400">{t('all_template')}</span>
                </div>
                <div className="cursor-pointer w-9 h-9 flex-none flex justify-center items-center"
                    onClick={() => {
                        templateRef.current?.open()
                        setOpenDropdown(false)
                    }}
                >
                    <IconBase icon="add-outline" size={12} color={Colors.blue[400]} />
                </div>
            </div>
        </div>
    }
    return <div>
        <Dropdown
            open={isOpenDropdown}
            trigger={["click"]}
            overlayStyle={{ borderRadius: 0 }}
            dropdownRender={() => dropdownRender()}
            onOpenChange={(value) => setOpenDropdown(value)}
        >
            <div className="cursor-pointer">
                {data.rfid_template_id ?
                    <span>{data.rfid_template_name}</span>
                    :
                    <span>{t("custom_template")}</span>
                }
            </div>
        </Dropdown>
        <ModalTemplateRFID ref={templateRef} callBack={getTemplate} />
    </div>
})