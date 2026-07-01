import { AdministrativeUnit, IWardShipping } from "core-model";
import { useCreateGeographyContext } from "core-modules";
import { SystemAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

export const ListSystemWard = observer(() => {
    const [t, i18n, ready] = useTranslation('geography');
    const { data } = useCreateGeographyContext()

    useMemo(async () => {
        if (Boolean(data.district_selected.district_gso_id) && Boolean(data.province_selected.province_gso_id)) {
            const res = await SystemAPI.wards(data.district_selected.district_gso_id as string)
            if (res.Status) {
                data.current_system_ward = res.Data.data.map((el: IWardShipping) => {
                    let ward = { ...new AdministrativeUnit(), ...data.district_selected }
                    ward.ward_gso_id = el.gso_id;
                    ward.ward_name = el.name
                    return ward
                })
            }
        }
    }, [data.district_selected.district_gso_id])

    return (
        <div className="w-full">
            <div className="flex flex-row ">
                <div className="flex flex-row items-center border-l px-2 h-[40px] flex-[4] justify-start border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("ward")}</span>
                </div>
                <div className="flex flex-row items-center border-l px-2 h-[40px] flex-1 justify-center border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("gso_code")}</span>
                </div>
                <div className="flex flex-row items-center border-l px-2 h-[40px] flex-[4] justify-start border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("district")}</span>
                </div>
                <div className="flex flex-row items-center border-l px-2 h-[40px] flex-1 justify-center border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("gso_code")}</span>
                </div>
                <div className="flex flex-row items-center border-l px-2 h-[40px] flex-[4] justify-start border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("province")}</span>
                </div>
                <div className="flex flex-row items-center border-l px-2 h-[40px] flex-1 justify-center border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("gso_code")}</span>
                </div>
                <div className="flex flex-row items-center border-x px-2 h-[40px] flex-[1.5] justify-center border-b border-gray-100">
                    <span className="text-lmd font-medium">{t("time_zone")}</span>
                </div>
            </div>
            <div className="flex flex-col w-full">
                {data.current_system_ward?.map((item, index) => (
                    <div key={index} className="w-full flex flex-row">
                        <div className="border-l px-2 border-b border-gray-100 w-full h-[40px] flex-[4] items-center flex" >
                            <span>{item.ward_name}</span>
                        </div>
                        <div className="w-full flex-1 h-[40px] px-2 border-l border-b border-gray-100 items-center flex justify-center">
                            <span>{item.ward_gso_id}</span>
                        </div>
                        <div className="border-l px-2 border-b border-gray-100 w-full h-[40px] flex-[4] items-center flex" >
                            <span>{item.district_name}</span>
                        </div>
                        <div className="w-full flex-1 h-[40px] px-2 border-l border-b border-gray-100 items-center flex justify-center">
                            <span>{item.district_gso_id}</span>
                        </div>
                        <div className="border-l px-2 border-b border-gray-100 w-full h-[40px] flex-[4] items-center flex" >
                            <span>{item.province_name}</span>
                        </div>
                        <div className="w-full flex-1 h-[40px] px-2 border-l border-b border-gray-100 items-center flex justify-center">
                            <span>{item.province_gso_id}</span>
                        </div>
                        <div className="flex flex-row items-center border-x px-2 h-[40px] flex-[1.5] justify-start border-b border-gray-100">
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
})