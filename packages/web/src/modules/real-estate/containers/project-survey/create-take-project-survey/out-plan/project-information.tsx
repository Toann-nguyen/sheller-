import classNames from "classnames";
import { ProjectRealEstateModel, ProjectSurveyResultModel } from "core-model";
import { MODAL_TYPE_PROJECT_PROPERTY } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectProjectPropertyCreate } from "src/based/containers/dropdown-select-project-property-create";
import { IconBase, ImageView } from "web-components";

interface IProps {
    data?: ProjectSurveyResultModel;
}

export const ProjectInformationIOutPlan = observer(({ data }: IProps) => {
    const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
    const [_, forceUpdate] = useReducer(x => x + 1, 0)


    const onSelectProjectProperty = (value: ProjectRealEstateModel, type: MODAL_TYPE_PROJECT_PROPERTY) => {
        if (type === MODAL_TYPE_PROJECT_PROPERTY.PROJECT) {
            data!.project = value;
            data!.project_id = value.id;
        } else {
            data!.project = value;
            data!.property_id = value.id;
        }
    }

    return (
        <div className="min-h-[114px] w-full p-3 border-b border-gray-100 flex gap-2 text-lmd text-gray-700">
            <div className="w-[160px] h-[90px] flex-none">
                {data?.project?.image_ids && data?.project?.image_ids?.length > 0 ?
                    <ImageView id={data?.project?.image_ids?.[0]} className="w-full h-full object-cover" />
                    :
                    <div
                        className="w-full h-full flex-none flex flex-col items-center justify-center gap-1 bg-gray-50 rounded-sm cursor-pointer text-green-500"
                    >
                        <IconBase icon="upload-outline" size={20} color={"currentColor"} />
                        <span className="text-[10px] leading-[12px] text-gray-700">{t('upload_image2')}</span>
                    </div>
                }
            </div>
            <div className="w-full flex flex-col gap-1">
                <div className="flex gap-2">
                    <span className="w-[100px] text-end text-gray-900 font-medium flex-none text-md">{t('project_per_property')}:</span>
                    <div className="w-[600px]">
                        <DropdownSelectProjectPropertyCreate
                            value={data?.project}
                            placeholder={t('enter_project_property')!}
                            onSelect={value => onSelectProjectProperty(value, MODAL_TYPE_PROJECT_PROPERTY.PROJECT)}
                            type={MODAL_TYPE_PROJECT_PROPERTY.PROJECT}
                        />
                    </div>

                </div>
                <div className="flex gap-2 items-start">
                    <span className="w-[100px] flex-none text-end">{t("invester")}:</span>
                    <span
                        className={classNames("text-gray-500",
                            { "text-gray-700": data?.project_id }
                        )}
                    >
                        {data?.project?.name || t("invester")}
                    </span>
                </div>
                <div className="flex gap-2 items-center">
                    <span className="w-[100px] flex-none text-end">{t('address')}:</span>
                    <span
                        className={classNames("text-gray-500",
                            { "text-gray-700": data?.project_id }
                        )}
                    >
                        {data?.project?.address || t('address')}
                    </span>
                </div>
                <div className="flex gap-2 items-center">
                    <span className="w-[100px] flex-none text-end"></span>
                    <span
                        className={classNames("text-gray-500",
                            { "text-gray-700": data?.project_id }
                        )}
                    >
                        {data?.project?.ward ? `${data?.project?.ward} ${data?.project?.district} ${data?.project?.province}` : t('enter_address2')}
                    </span>
                </div>
            </div>
        </div>
    )
})
