import { Dropdown, Tabs } from "antd";
import { useCreateDeviceRFIDContext } from "core-modules";
import { ResourceAPI, WarehouseAPI } from "core-server";
import { AUTHENTICATION_CONNECT, METHOD_CONNECT, TYPE_DEVICE_RFID } from "core/src/models/device-rfid-model";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectPositionContainer } from "src/based/containers/select-position";
import { SelectStoreOrWarehouseContainer } from "src/based/containers/select-store-or-warehouse";
import { v4 } from "uuid";
import { IconBase, RadioGroup, UploadSingleImage } from "web-components";

interface IProps {
}
export const ContentCreateDeviceRFID = observer(({ }: IProps) => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "create_device_rfid" });
    const { data, producer } = useCreateDeviceRFIDContext()
    const [dataDevice, setDataDevice] = useState<any[]>([]);
    useEffect(() => {
        if (data.rfid_producer_id) {
            WarehouseAPI.getDeviceFromProducer({ rfid_producer_id: data.rfid_producer_id }).then((res) => {
                if (res.Status) {
                    setDataDevice(res.Data.data)
                } else {
                    setDataDevice([])
                }

            })

        }
    }, [data.rfid_producer_id])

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
            data.image_id = res1.data.id;
        }
    }

    let previewTopic = producer.find(x => x.id === data.rfid_producer_id)?.topic;
    let previewTotoriel = producer.find(x => x.id === data.rfid_producer_id)?.user_manual;

    return <div className="flex flex-col space-y-2">
        <div className="flex flex-row relative">
            <div className="flex flex-col space-y-1.5 w-2/3 flex-none">
                <div className="flex flex-row space-x-1">
                    <span className="w-[90px] flex-none text-right">{t("onwer")}:</span>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: producer.map(x => ({ key: x.id, label: x.name })),
                            onClick: (item) => {
                                data.rfid_producer_id = Number(item.key);
                                data.model_reader = undefined;
                            }
                        }}
                    >
                        <div className="cursor-pointer w-full flex flex-row border-b">
                            {!data.rfid_producer_id ?
                                <span className="text-gray-500 w-full">{t("choose_onwer")}</span>
                                :
                                <span className="w-full">{producer.find(x => x.id === data.rfid_producer_id)?.name}</span>
                            }
                            <IconBase size={16} icon="arrowdown" />
                        </div>

                    </Dropdown>
                </div>
                <div className="flex flex-row space-x-1">
                    <span className="w-[90px] flex-none text-right">{t("model")}:</span>
                    <RadioGroup
                        value={Number(data.type_device)}
                        onChange={(value) => data.type_device = Number(value)}
                        data={[
                            { label: t("pos"), value: TYPE_DEVICE_RFID.TYPE_VENDING_MACHINE },
                            { label: t("antenna_security"), value: TYPE_DEVICE_RFID.TYPE_SECURITY_ANTENNA },
                            { label: t("warehouse_device"), value: TYPE_DEVICE_RFID.TYPE_WAREHOUSE_EQUIPMENT },
                            { label: t("device_scan_warehouse"), value: TYPE_DEVICE_RFID.TYPE_STOCKTAKING_DEVICE },
                        ]}
                    />
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("model_name")}:</span>
                    <Dropdown
                        trigger={["click"]}
                        menu={{
                            items: dataDevice.map(x => ({ key: x.id, label: x.name })),
                            onClick: (item) => {
                                // data.rfid_producer_device_id = Number(item.key);
                                data.model_reader = item.key;
                            }
                        }}
                    >
                        <div className="cursor-pointer w-full flex flex-row border-b">
                            {!data.model_reader ?
                                <span className="text-gray-500 w-full">{t("choose_onwer")}</span>
                                :
                                <span className="w-full">{dataDevice.find(x => String(x.id) === data.model_reader)?.name}</span>
                            }
                            <IconBase size={16} icon="arrowdown" />
                        </div>
                    </Dropdown>
                </div>
            </div>
            <div className="flex absolute  right-3">
                <UploadSingleImage
                    className="bg-gray-50 h-[110px] aspect-[16/9] object-cover"
                    onChangeImage={(file) => { uploadImage(file) }}
                    id={data.image_id}
                />
            </div>
        </div>
        <div className="flex flex-row gap-x-4">
            <div className="flex flex-col space-y-1.5 w-full">
                <div className="pt-3">
                    <span className="text-llg font-medium">{t('setting')}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("location_using")}:</span>
                    <SelectStoreOrWarehouseContainer
                        label={t("choose_warehouse")!}
                        item={data.warehouse || data.pose}
                        onSelect={(item, type) => {
                            if (type === "pos") {
                                data.pose = item;
                                data.warehouse = undefined;
                            } else {
                                data.warehouse = item;
                                data.pose = undefined;
                            }

                        }}
                    >
                        {(data.warehouse || data.pose) ?
                            <div className="border-b">
                                {data.pose &&
                                    <span className="text-gray-900">{data.pose?.name}</span>
                                }
                                {data.warehouse &&
                                    <span className="text-gray-900">{data.warehouse.name}</span>
                                }
                            </div>
                            :
                            <div className="border-b">
                                <span className="text-gray-500">{t("select_location_using")}</span>
                            </div>
                        }
                    </SelectStoreOrWarehouseContainer>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("position_setting")}:</span>
                    <SelectPositionContainer
                        label={t("choose_position_setting")!}
                        disabled={!data.warehouse && !data.pose}
                        object_id={data.warehouse?.id || data.pose?.id}
                        onSelect={(item: any) => {
                            data.position_block = item;
                            data.coordinates = item?.coordinates;
                        }}
                        item={data.position_block}
                    />
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("position")}:</span>
                    <input className="w-full border-b focus:outline-none"
                        placeholder={t("enter_position")!}
                        value={data.coordinates}
                        onChange={(e) => data.coordinates = e.target.value}
                    />
                </div>

                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("connect_type")}:</span>
                    <RadioGroup
                        value={data.method}
                        disabled
                        onChange={(value) => data.method = value}
                        data={[
                            { label: "MQTT", value: METHOD_CONNECT.MQTT },
                            { label: "Websocket", value: METHOD_CONNECT.WEBSOCKET },
                            { label: "HTTP POST", value: METHOD_CONNECT.HTTP_POST },
                        ]}
                    />
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("borker")}:</span>
                    <input className="w-full border-b focus:outline-none"
                        placeholder={t("enter_borker")!}
                        value={data.broker}
                        onChange={(e) => data.broker = e.target.value}
                    />
                </div>

                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("confirm")}:</span>
                    <RadioGroup
                        value={data.authentication}
                        onChange={(value) => data.authentication = value}
                        data={[
                            { label: t("basic"), value: AUTHENTICATION_CONNECT.BASIC },
                            { label: t("jwt"), value: AUTHENTICATION_CONNECT.JWT },
                        ]}
                    />
                </div>
                <div className="flex flex-row">
                    <span className="w-[90px]" />
                    <div className="flex flex-col">
                        <div className="flex flex-row space-x-2">
                            <span className="w-[80px] flex-none text-right">{t("user")}:</span>
                            <input className="w-full border-b focus:outline-none"
                                placeholder={t("enter_user")!}
                                value={data.user}
                                onChange={(e) => data.user = e.target.value}
                            />
                        </div>
                        <div className="flex flex-row space-x-2">
                            <span className="w-[80px] flex-none text-right">{t("password")}:</span>
                            <input className="w-full border-b focus:outline-none"
                                placeholder={t("enter_password")!}
                                type="password"
                                value={data.password}
                                onChange={(e) => data.password = e.target.value}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("name_device")}:</span>
                    <input className="w-full border-b focus:outline-none"
                        placeholder={t("enter_name")!}
                        value={data.name}
                        onChange={(e) => data.name = e.target.value}
                    />
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("ip")}:</span>
                    <input className="w-full border-b focus:outline-none"
                        placeholder={t("enter_ip_host")!}
                        value={data.ip_lan}
                        onChange={(e) => data.ip_lan = e.target.value}
                    />
                </div>


                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("mac")}:</span>
                    <input className="w-full border-b focus:outline-none"
                        placeholder={t("enter_mac")!}
                        value={data.mac}
                        onChange={(e) => data.mac = e.target.value}
                    />
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("customer_code")}:</span>
                    <span>{data.customer_code}</span>
                </div>
                <div className="flex flex-row space-x-2">
                    <span className="w-[90px] flex-none text-right">{t("device_code")}:</span>
                    <span className="">{data.code}</span>
                </div>
            </div>

            <div className="w-[400px] justify-end items-end flex h-full flex-none">
                {previewTopic &&
                    <div className="bg-gray-50 min-h-0">
                        <Tabs tabBarGutter={0}
                            tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0 }}
                        >
                            <Tabs.TabPane tab={<span className="px-3">{t("topic")}</span>} key={"0"}>
                                <div className="overflow-y-auto p-3 h-[320px]">
                                    {previewTopic}
                                </div>
                            </Tabs.TabPane>
                            <Tabs.TabPane
                                key={"1"}
                                tab={<span className="px-3">{t("totoriel")}</span>}
                            >
                                <div className="overflow-y-auto h-[320px] p-3">
                                    {previewTotoriel}
                                </div>
                            </Tabs.TabPane>
                        </Tabs>
                    </div>
                }
            </div>
        </div>
    </div >
})