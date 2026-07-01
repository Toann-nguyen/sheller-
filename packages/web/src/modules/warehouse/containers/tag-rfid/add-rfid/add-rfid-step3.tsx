import { mdiCircleSmall } from "@mdi/js";
import { Icon } from "@mdi/react";
import { useCreateRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";

export const AddRFIDStep3 = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "add" });
    const { data } = useCreateRFIDContext();
    return <div className="flex flex-col ">
        <div className="px-3 py-2 flex flex-row items-center justify-between">
            <div className="text-gray-900 flex flex-row space-x-1">
                <span className="w-[110px] text-right">{t("implementer")}:</span>
                <span>{data.created_by_name}</span>
            </div>
        </div>
        <div className="w-full flex justify-center items-center">
            <div className="w-[366px] relative py-12">
                <div className="flex flex-col space-y-3">
                    <div className="text-lxl font-medium">
                        <span>{t('you_added')}</span>
                    </div>
                    <div className="flex flex-row items-center text-gray-700">
                        <div className="w-5">
                            <Icon path={mdiCircleSmall} size={"16px"} />
                        </div>

                        <span className="text-lmd">{t('new_rfid')}: {data.responeData?.tag_infos.length}</span>
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <div className="flex flex-row items-center text-gray-700">
                            <div className="w-5">
                                <Icon path={mdiCircleSmall} size={"16px"} />
                            </div>
                            <span className="text-lmd">{t('rfid_oleady_exist')}: 2</span>
                        </div>
                        <div className="flex flex-row items-center text-gray-700 space-x-1">
                            <div className="w-5"></div>
                            <span className="text-lxs text-gray-500">{t('alert_quantity_oleady_exist')}</span>
                        </div>
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <div className="flex flex-row items-center text-gray-700">
                            <div className="w-5">
                                <Icon path={mdiCircleSmall} size={"16px"} />
                            </div>
                            <span className="text-lmd">{t('rfid_oleady_exist')}: 2</span>
                        </div>
                        <div className="flex flex-row items-center text-gray-700">
                            <div className="w-5"></div>
                            <span className="text-lxs text-gray-500">{t('alert_quantity_using')}</span>
                        </div>
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <div className="flex flex-row items-center text-gray-700">
                            <div className="w-5">
                                <Icon path={mdiCircleSmall} size={"16px"} />
                            </div>
                            <span className="text-lmd">{t('rfid_using')}: 2</span>
                        </div>
                        <div className="flex flex-row items-center text-gray-700">
                            <div className="w-5"></div>
                            <span className="text-lxs text-gray-500">{t('alert_quantity_using')}</span>
                        </div>
                    </div>
                    <div className="flex flex-col space-y-1.5">
                        <div className="flex flex-row items-center text-gray-700">
                            <div className="w-5">
                                <Icon path={mdiCircleSmall} size={"16px"} />
                            </div>
                            <span className="text-lmd">{t('rfid_exported')}: 2</span>
                        </div>
                        <div className="flex flex-row items-center text-gray-700">
                            <div className="w-5"></div>
                            <span className="text-lxs text-gray-500">{t('alert_quantity_exported')}</span>
                        </div>
                    </div>
                    <CheckBox label={t("processed_duplicate_tag")!} size="xs" primary />
                </div>

                <div className="absolute top-0 right-0 opacity-25">
                    <IconBase size={264} icon="rfidcard-outline" color={Colors.orange[400]} />
                </div>
            </div>
        </div>
    </div>
})