import { UploadFileCase } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { uploadProcessService } from "web-common";
import { ButtonBase, DatePickerAnt, InputEditing, UploadSingleImage } from "web-components";

interface Iprops {
    onChnageDisplayType: (type: string) => void
}

export const StoreSettingScreen = observer(({ onChnageDisplayType }: Iprops) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "store_config" });

    const handleComback = () => {
        onChnageDisplayType("general")
    }

    const readFile = (file) => {
        if (file) {
            let uc = new UploadFileCase(file, file.name);
            uploadProcessService.doJob(uc, true).then(async (resFile) => {
                if (resFile) {
                    // item.id = resFile.id;
                }
            })
        }
    }


    return (
        <div className="w-full h-full flex flex-col">
            <div className="h-[48px] px-3 flex flex-row items-center border-b border-gray-100 ">
                <span className="text-llg font-medium">{t("pos_and_firm")}</span>
            </div>
            <div className="flex-1 p-3 flex flex-col space-y-3">
                <div className="flex flex-row space-x-2">
                    <span className="w-[160px]"></span>
                    <div className="w-[200px] h-[112px]">
                        <UploadSingleImage
                            // image={data?.image}
                            onChangeImage={(e) => {
                                readFile(e)
                            }}
                            // id={data?.image_ids && data?.image_ids[0]}
                            imageSizeLabel="[16:9]"
                            width={200}
                            height={112}
                            className='w-full h-full text-lxs px-2 '
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("international_name")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("short_name")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("tax_code")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("address")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("reqpersentative")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("phone_number")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("active_date")}:</span>
                    <div className="w-1/3">
                        <DatePickerAnt
                            format='DD/MM/YYYY'
                            value={true ? moment("YYYY-MM-DD HH:mm:ss") : undefined}
                            onChange={(e) => { }}
                            minimumDate={moment().startOf('date')}
                            clearIcon={true}
                            className="p-0"
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("manaage_by")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-start space-x-2">
                    <span className="w-[160px] text-md text-right">{t("business_type")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[160px] text-md text-right">{t("status")}:</span>
                    <div className="w-2/3">
                        <InputEditing
                            value=""
                            className=""
                            onChange={() => { }}
                        />
                    </div>
                </div>
            </div>
            <div className="flex flex-row border-t border-gray-100 p-2 justify-end">
                <ButtonBase
                    size="small"
                    template="ActionBase"
                    onClick={() => handleComback()}
                    label={t("back") || ""}
                />
                <ButtonBase
                    size="small"
                    template="ActionBlue"
                    onClick={() => { }}
                    label={t("confirm") || ""}
                />
            </div>
        </div>
    )
})