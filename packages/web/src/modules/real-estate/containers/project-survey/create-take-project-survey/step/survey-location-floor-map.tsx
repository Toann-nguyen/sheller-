import classNames from "classnames";
import { dataRealEstateCategories } from "core-assets";
import { useCreateProjectSurveyResultContext, useManagementProjectSurveyContext } from "core-modules";
import { HAS_MULTIPLE_ZONE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LocationOnTheMapDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/location-on-the-map-detail";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";
import { FloorMapProject } from "../../project-survey-detail/floor-map-project";

export const SurveyLocationFloorMap = observer(() => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const { data, dataFloorMap } = useCreateProjectSurveyResultContext()

    const { checkShowContent } = useManagementProjectSurveyContext()


    console.log(data)

    const onSelectCategories = (id: number) => {
        console.log(data.category_ids)
        console.log(id)
        if (data?.category_ids?.includes(id)) {
            data!.category_ids = data!.category_ids?.filter(item => item !== id)
        } else {
            data!.category_ids = [...data!.category_ids || [], id]
        }
    }

    return (
        <div className="text-lmd text-gray-700 py-3">
            <div className="flex flex-col gap-5">

                <div className="flex flex-col gap-0.5">
                    <span className="text-llg text-gray-900 font-medium mb-2 mx-3">I. {t('general_features_amenities_and_services')}</span>
                    <div className="flex flex-row gap-2 mx-3">
                        {dataRealEstateCategories?.map(item => (
                            <div
                                onClick={() => {
                                    onSelectCategories(item.id)
                                }}
                                className={classNames("w-[80px] h-[50px] flex-none flex flex-col gap-0.5 items-center justify-center relative rounded-sm text-gray-500 cursor-pointer",
                                    { "border border-blue-300": data!.category_ids?.includes(item?.id) },
                                    { "border border-gray-100": !data!.category_ids?.includes(item?.id) }
                                )}
                                key={item?.id}>
                                <IconBase icon={item?.icon} size={24} color={"currentColor"} />
                                <span className="text-lxs">{t(item?.label)}</span>
                                {data!.category_ids?.includes(item?.id) && <IconBase icon={"verified-outline"} size={10} color={Colors.blue[300]} className="absolute top-1 right-1" />}
                            </div>
                        ))}
                    </div>
                    <CheckBox
                        checked={data?.has_multiple_zone === HAS_MULTIPLE_ZONE.SINGLE}
                        label={t('the_project_asset_has_a_house_or_building')!}
                        className="text-blue-600 mx-1.5 "
                        size="md"
                        primary
                        disabled
                    />
                </div>
                <LocationOnTheMapDetail data={data.map} isUpdate={true} checkShowContent={checkShowContent} />
                <FloorMapProject data={data} isUpdate={true} checkShowContent={checkShowContent} dataFloorMap={dataFloorMap} />
            </div>
        </div>
    )
});