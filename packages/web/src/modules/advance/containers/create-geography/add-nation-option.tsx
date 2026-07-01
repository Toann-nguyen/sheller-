import { UploadFileCase, useCreateGeographyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { uploadProcessService } from "web-common";
import { IconBase, InputEditing, UploadSingleImage } from "web-components";
import { SelectTimeZone } from "web-container";

export const AddNationOption = observer(() => {
    const [t, i18n, ready] = useTranslation('geography');
    const { data } = useCreateGeographyContext()
    const onRemoveItem = (item) => {
        data.nation.time_zone = data.nation.time_zone.filter(x => x.id !== item.id);
    }

    const onSelectTimeZone = (item) => {
        let check = data.nation?.time_zone?.find(x => x.id === item.id);
        if (!check) {
            data.nation!.time_zone = [...data.nation?.time_zone || [], item];
        }
    }

    const readFile = (file) => {
        let uc = new UploadFileCase(file, file.name);
        uploadProcessService.doJob(uc, true).then(async (resFile) => {
            console.log("Upload file res", resFile);
            let item = {
                image: file,
                image_link: URL.createObjectURL(file),
                id: resFile.id
            }
            data.nation.image_id = [resFile.id]
        })
    }

    return (
        <div className="w-full flex flex-row">
            <div className="w-full flex-[2] flex flex-col py-2 px-3 space-y-2">
                <div className="flex flex-row w-full space-x-2">
                    <span className="text-md flex-none w-[100px] text-right">{t("nation")}:</span>
                    <div className="w-full">
                        <InputEditing
                            value={data.nation?.country_name || ""}
                            onChange={value => data.nation.country_name = value}
                            placeholder={t("enter_nation") || ""}
                        />
                    </div>
                </div>
                <div className="flex flex-row w-full space-x-2">
                    <span className="text-md flex-none w-[100px] text-right">{t("zip_code")}:</span>
                    <div className="w-full">
                        <InputEditing
                            placeholder={t("enter_zip_code") || ""}
                            value={data.nation?.zip_code || ""}
                            onChange={value => data.nation.zip_code = value}
                        />
                    </div>
                </div>
                <div className="flex flex-row space-x-10">
                    <div className="flex flex-row w-full space-x-2 flex-1">
                        <span className="text-md flex-none w-[100px] text-right">{t("currency")}:</span>
                        <div className="w-full">
                            <InputEditing
                                placeholder={t("enter_currency") || ""}
                                value={data.nation?.currency_name || ""}
                                onChange={value => data.nation.currency_name = value}
                            />
                        </div>
                    </div>
                    <div className="flex flex-row w-full space-x-2 flex-1">
                        <span className="text-md flex-none">{t("currency")} ({t("acronym")}):</span>
                        <div className="w-full">
                            <InputEditing
                                placeholder={t("enter_currency_acronym") || ""}
                                value={data.nation?.currency_acranym || ""}
                                onChange={value => data.nation.currency_acranym = value}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex flex-row w-full space-x-2">
                    <span className="text-md flex-none w-[100px] text-right">{t("geography_code")}:</span>
                    <div className="w-full">
                        <InputEditing
                            placeholder={t("enter_geography_code") || ""}
                            value={(data.nation?.country_code) || ""}
                            onChange={value => data.nation.country_code = value}
                        />
                    </div>
                </div>
                <div className="flex flex-row w-full space-x-2">
                    <span className="text-md flex-none w-[100px] text-right">{t("time_zone")}:</span>
                    <div className="w-full flex flex-row flex-wrap items-center gap-2">
                        {data.nation?.time_zone && data.nation?.time_zone?.length > 0 && data.nation?.time_zone?.map((item, index) =>
                            <div key={index} className=" h-[30px] w-[120px] py-1 px-5 flex flex-row space-x-1 justify-center items-center rounded-full bg-blue-50">
                                <span className="text-lmd flex-none text-blue-600">{item.name}</span>
                                <div className="flex flex-col flex-none" onClick={() => { onRemoveItem(item) }}> <IconBase icon="close-outline" size={"16px"} color={Colors.gray[600]} /></div>
                            </div>

                        )}
                        <div className="">
                            <SelectTimeZone
                                excludeIds={data.nation?.time_zone?.map(x => Number(x.id)) || []}
                                onSelect={(item) => {
                                    onSelectTimeZone(item)
                                }}
                            />
                        </div>
                    </div>

                </div>
            </div>
            <div className="flex flex-row items-center justify-center flex-[1.5]">
                <UploadSingleImage
                    onChangeImage={(file) => {
                        file && readFile(file)
                    }}
                    id={data.nation.image_id?.length > 0 ? data.nation.image_id[0] : undefined}
                    className='w-[320px] h-[120px] text-md object-contain'
                />
            </div>
        </div>
    )
})