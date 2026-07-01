import { useProjectSurveyDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase } from "web-components";

interface IProps {

}
export const ProjectSurveyDetailHeader = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" })
  const { isUpdate, setUpdate } = useProjectSurveyDetailContext()
  return <div className="h-12 w-full px-3 flex items-center justify-between border-b border-gray-100 ">
    <span className="text-llg font-medium text-gray-900">{t("survey_result_detail")}</span>
    <div className="flex gap-2">
      <ButtonBase
        label={t("print_the_survey_form")!}
        size="xs"
        template="ActionBase"
        className="rounded-sm"
      />
      {!isUpdate && <ButtonBase
        label={t("update")!}
        size="xs"
        template="ActionBlueOutline"
        iconLeft="edit-outline"
        onClick={() => setUpdate(true)}
        className="rounded-sm"
      />}
    </div>
  </div>
})
