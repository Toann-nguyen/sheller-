import { useCreateRFIDContext } from "core-modules";
import { ResourceAPI } from "core-server";
import { dataRFIDMaterial, dataRFIDTag, dataRFIDTagType } from "core/src/based/servers/params/create-rfid.param";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { RadioGroup, UploadSingleImage } from "web-components";
import { DropdownSelectWarehouse } from "web-container";
import { DropdownSelectTemplateRFID } from "./dropdown-select-template-rfid";

export const InformationAddRFID = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { data } = useCreateRFIDContext();
    const uploadImage = async (file) => {
        let nameImage = v4();
        let preFile = await ResourceAPI.prepare({
            mimetype: "image/jpeg",
            name: nameImage,
        })
        if (preFile.Status) {
            let upload_url = preFile.Data.data.upload_url;
            let formData = new FormData();
            formData.append("file", file);
            let resUpload = await fetch(upload_url, {
                method: 'POST',
                body: formData
            })
            let res1 = await resUpload.json();
            console.log(res1)
            data.image_id = res1.data.id;
        }
    }
    return <div className="px-3 flex flex-col space-y-2">
        <div className="text-gray-900 flex flex-row space-x-1">
            <span className="w-[110px] text-right">{t("implementer")}:</span>
            <span>{data.created_by_name}</span>
        </div>
        <div className="text-gray-900 flex flex-row space-x-1">
            <span className="w-[110px] text-right">{t("implementation_date")}:</span>
            <span>{moment(data.created_at).format("DD/MM/YYYY")}</span>
        </div>
        <div className="text-gray-900 flex flex-row items-center space-x-1">
            <span className="w-[110px] text-right">{t("warehouse")}:</span>
            <DropdownSelectWarehouse
                warehouseId={Number(data.warehouse_id)}
                onSelect={(item) => {
                    data.warehouse_id = String(item.id);
                    data.warehouse_name = item.name;
                }}
            >
                {data.warehouse_id ?
                    <div className="hover:border-b">
                        <span>{data.warehouse_name}</span>
                    </div>
                    :
                    <div>
                        <span className="text-gray-500">{t("select_warehouse")}</span>
                    </div>
                }
            </DropdownSelectWarehouse>
        </div>
        <div className="flex flex-row bg-gray-50 p-3 w-full space-x-8">
            <div className=" flex flex-col space-y-1 w-3/4">
                <div className="space-x-2 flex flex-row items-center">
                    <span className="w-[75px] text-right">{t("size")}:</span>
                    <input className="w-10 bg-transparent text-right flex-none focus:outline-none border-b" placeholder="0"
                        onChange={(e) => { data.long = e.target.value }}
                        value={data.long}
                        disabled={!!data.rfid_template_id}
                    />
                    <span>x</span>
                    <input className="w-10 bg-transparent text-right flex-none focus:outline-none border-b" placeholder="0"
                        onChange={(e) => { data.width = e.target.value }}
                        value={data.width}
                        disabled={!!data.rfid_template_id}
                    />
                    <span>x</span>
                    <input className="w-10 bg-transparent text-right flex-none focus:outline-none border-b" placeholder="0"
                        onChange={(e) => { data.height = e.target.value }}
                        value={data.height}
                        disabled={!!data.rfid_template_id}
                    />
                    <span>{t("size_label")}</span>
                </div>
                <div className="space-x-2 flex flex-row items-center">
                    <span className="w-[75px] text-right">{t("material")}:</span>
                    <RadioGroup
                        onChange={(value) => data.material = value}
                        value={data.material}
                        disabled={!!data.rfid_template_id}
                        data={dataRFIDMaterial.map((x => {
                            return {
                                label: t(x.name),
                                value: x.id
                            }
                        }))} />
                </div>
                <div className="space-x-2 flex flex-row items-start">
                    <span className="w-[75px] text-right">{t("type_tag")}:</span>
                    <RadioGroup vertical
                        disabled={!!data.rfid_template_id}
                        onChange={(value) => data.tag_type = value}
                        value={data.tag_type}
                        data={dataRFIDTagType.map((x => {
                            return {
                                label: x.name,
                                value: x.id
                            }
                        }))} />
                </div>
                <div className="space-x-2 flex flex-row items-center">
                    <span className="w-[75px] text-right">{t("tag")}:</span>
                    <RadioGroup
                        disabled={!!data.rfid_template_id}
                        onChange={(value) => data.tag = value}
                        value={data.tag}
                        data={dataRFIDTag.map((x => {
                            return {
                                label: x.name,
                                value: x.id
                            }
                        }))} />
                </div>
                <div className="flex flex-col">
                    <span className="w-[75px] text-right">{t("note")}:</span>
                    <div className="pl-5">
                        <textarea
                            disabled={!!data.rfid_template_id}
                            className="w-full focus:outline-none p-2 rounded"
                            placeholder={t("enter_note")!}
                            onChange={(e) => { data.description = e.target.value }}
                            value={data.description}
                        />
                    </div>
                </div>
            </div>
            <div className="w-1/3 flex flex-col space-y-2">
                <div className="flex flex-row space-x-1">
                    <span>{t("template")}:</span>
                    <DropdownSelectTemplateRFID />
                </div>
                <div className="flex justify-start items-start">
                    <UploadSingleImage
                        disable={!!data.rfid_template_id}
                        className="bg-white h-[120px] w-[214px] object-cover"
                        onChangeImage={(file) => { uploadImage(file) }}
                        id={data.image_id}
                    />
                </div>
            </div>
        </div>
    </div>
})