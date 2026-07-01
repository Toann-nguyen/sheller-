import { dataRentalPurposeProject } from "core-assets";
import { ProjectRealEstateModelDetail, ProjectSurveyModel } from "core-model";
import { RealEstateAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";
import { DropdownInformationSurvey } from "./dropdown-information-survey";

interface IProps {
    project_id?: number
}

export const ItemDetailProjectV2 = observer(({ project_id, }: IProps) => {
    const [t] = useTranslation("real_estate", { keyPrefix: "list" });
    const { cacheStore, sessionStore } = useCoreStores()
    const [projectDetail, setProjectDetail] = useState<ProjectRealEstateModelDetail>()
    const [lastServey, setLastServey] = useState<ProjectSurveyModel>()

    const getThelastServey = (data) => {
        setLastServey(data)
    }
    const convertLabelRentalPurposeProject = (rental_purpose: number[]) => {
        if (rental_purpose?.length > 0) {
            const selectedNames = dataRentalPurposeProject
                .filter(purpose => rental_purpose.includes(purpose.id))
                .map(purpose => t(purpose.label));

            return selectedNames?.join(', ')
        }
        return t('no_information')
    }


    useEffect(() => {
        const fetchedData = async (project_id) => {
            if (!project_id) {
                return
            }
            try {
                const res = await RealEstateAPI.detailProject(project_id)
                if (res.Status) {
                    setProjectDetail(res?.Data?.data)
                }
            } catch (error) {
                console.log(error)
            }
        }
        fetchedData(project_id)

    }, [project_id])

    const projectCategory = useMemo(() => {
        return cacheStore.listProjectCategory.filter((item) => projectDetail?.category_ids?.includes(item.id))
    }, [cacheStore.listProjectCategory, projectDetail?.category_ids])

    return (
        <div className="flex flex-none w-full">
            <div className="flex flex-none w-full">
                <div className="w-full p-3 flex gap-3 text-lmd text-gray-700">
                    <div className="w-[196px] h-[110px] flex-none">
                        <ImageView src="/images/building.png" className="w-full h-full flex-none object-cover" />
                    </div>
                    <div className="flex flex-col justify-between">
                        <div className="flex flex-col gap-1">
                            <div className="flex flex-row flex-wrap items-center gap-1 mb-2">
                                <span className="text-llg text-gray-900 font-medium">
                                [{projectDetail?.code}] {projectDetail?.name}
                                </span>
                                <div className="flex flex-row gap-2 flex-wrap">
                                    {projectCategory && projectCategory?.map(item => (
                                        <div key={item.id} className="px-1.5 py-0.5 flex items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
                                            <IconBase icon={item?.icon_name || "villa-outline"} size={16} color="currentColor" />
                                            <span className="flex-none">{item?.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex gap-1">
                                <IconBase icon="star-outline" size={16} color={"currentColor"} />
                                <span className="line-clamp-1">{t("formality")}: {convertLabelRentalPurposeProject(projectDetail?.rental_purpose || [])}</span>
                            </div>
                            <div className="flex gap-1">
                                <IconBase icon="profile-outline" size={16} color={"currentColor"} />
                                <span className="line-clamp-1">{t("invester")}: {projectDetail?.investors?.[0]?.name}</span>
                            </div>
                            <div className="flex gap-1">
                                <IconBase icon="location-outline" size={16} color={"currentColor"} />
                                <span className="line-clamp-1">{t("address")}: {projectDetail?.address ? `${projectDetail?.address}, ${projectDetail?.ward}, ${projectDetail?.district}, ${projectDetail?.province}` : t("no_information_address")}</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="flex gap-1 text-gray-500">
                                    <IconBase icon="bed" size={16} color={"currentColor"} />
                                    <span className="line-clamp-1">80</span>
                                </div>
                                <div className="flex gap-1 text-gray-500">
                                    <span className="flex-none">{t("final_survey")}:</span>
                                    <span className="line-clamp-1">{moment().format("DD/MM/YYYY")}</span>
                                    <DropdownInformationSurvey />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="w-[270px] p-3 flex-none flex flex-col gap-1 text-gray-700">
                    <span className="text-llg text-gray-900 font-medium">
                        {t('information')}
                    </span>
                    <div className="flex gap-1">
                        <IconBase icon="profile-outline" size={16} color={"currentColor"} />
                        <span className="line-clamp-1">{t("propose")}: {sessionStore.profile?.fullname}</span>
                    </div>
                    <div className="flex gap-1">
                        <IconBase icon="detail-3" size={16} color={"currentColor"} />
                        <span className="line-clamp-1">{t("day")}: {moment().format("DD/MM/YYYY")}</span>
                    </div>
                </div>
            </div>
        </div>
    )
})
