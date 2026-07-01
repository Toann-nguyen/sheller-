import { Spin } from "antd";
import { useCreateProjectSurveyContext, useProjectSurveyDetailContext } from "core-modules";
import { PROJECT_SURVEY_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { DetailInformationProject } from "src/modules/real-estate/components/project-survey/project-survey-detail/detail-information-project";
import { ProjectSurveyDetailHeader } from "src/modules/real-estate/components/project-survey/project-survey-detail/header";
import { InformationProjectSurveyDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/personal-information";
import { SurveyPlansInformationDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/survey-plans-information";
import { ContentResultSurveyContainer } from "src/modules/real-estate/containers/project-survey/project-survey-detail/content-result-survey/content-result-survey-container";
import { GeneralFeaturesServicesProject } from "src/modules/real-estate/containers/project-survey/project-survey-detail/general_features_services_project";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";

export const ProjectSurveyDetailContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const { id } = useParams()
  const { isRefreshing, isUpdate, itemUpdate, setUpdate, setItemUpdate, onRefresh: onRefreshDetail, checkShowContent } = useProjectSurveyDetailContext()
  const { onUpdate } = useCreateProjectSurveyContext()

  const handleUpdateProjectSurvey = async () => {
    try {
      showLoading()
      const rs = await onUpdate(Number(id));
      if (rs.status) {
        Toast(rs.message || "", "success")
        onClose()
      } else {
        Toast(rs.message || "", "error")
      }
      hideLoading()

    } catch (error) {
      console.log(error)
    }
  }

  const onClose = async () => {
    await setUpdate(false)
    await onRefreshDetail()
  }

  const isShowContentByStatusSuccess = () => {
    if (!itemUpdate?.status
      || itemUpdate?.status === PROJECT_SURVEY_STATUS.SUCCESS) {
      return true;
    }
    return false;
  }

  return (
    <div className="w-full h-full flex flex-col">
      {!isRefreshing &&
        <>
          <ProjectSurveyDetailHeader />
          <div className="flex h-full pb-[100px] flex-col gap-5 overflow-y-auto">
            <InformationProjectSurveyDetail data={itemUpdate?.project} />
            <SurveyPlansInformationDetail data={itemUpdate} />
            <ContentResultSurveyContainer isUpdate={isUpdate} data={itemUpdate} />
            {isShowContentByStatusSuccess() &&
              <>
                <GeneralFeaturesServicesProject isUpdate={isUpdate} data={itemUpdate!} checkShowContent={checkShowContent} />
                <DetailInformationProject isUpdate={isUpdate} data={itemUpdate?.detail!} checkShowContent={checkShowContent} />
              </>
            }

            {isUpdate && <div className='bg-white h-[52px] border-gray-100 border-t flex flex-row p-2 justify-end space-x-2 fixed bottom-0 right-0 left-0' style={{ zIndex: '1000' }}>
              <ButtonBase
                label={t('cancel') || ''}
                size='xs'
                onClick={() => onClose()}
                template='ActionBase'
                className="rounded-sm"
              />
              <ButtonBase
                label={t("complete") || ""}
                size='xs'
                onClick={() => handleUpdateProjectSurvey()}
                template={"ActionBlue"}
                iconLeft='complete'
                className="rounded-sm"
              />
            </div>}
          </div>
        </>
      }
      {isRefreshing && <div className="w-full h-full opacity-100 absolute left-0 right-0 bottom-0 top-0 z-[9999]
                                    flex justify-center items-center flex-col"
        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}>
        <Spin />
        <span>Loading...</span>
      </div>
      }
    </div>
  )
})
