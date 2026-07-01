import { KEY_PERSONAL_SERVICE } from "core-server";

interface IProps {
  label: string;
  labelKey: KEY_PERSONAL_SERVICE;
  buttonAction?: React.ReactNode;
}

export const LabelProjectSurveyDetail = ({ label, labelKey, buttonAction }: IProps) => {
  // const { checkShowContent, handleToggleStateContent } = useManagementProjectSurveyContext()
  return (
    <div className="w-full flex items-center justify-between border-b border-gray-100">
      <span className="w-full text-llg text-gray-900 font-medium pb-2">{label}</span>
      <div className="flex items-center gap-2">
        {buttonAction && buttonAction}
        <button
          // onClick={() => handleToggleStateContent(labelKey)}
          className="flex items-center justify-center h-7 w-7 rounded-full text-gray-500 hover:bg-gray-100 hover:text-green-500">
          {/* {checkShowContent(labelKey) && <IconBase icon="arrowdown" size={16} color={"currentColor"} />} */}
          {/* {!checkShowContent(labelKey) && <IconBase icon="arrowright" size={16} color={"currentColor"} />} */}
        </button>
      </div>
    </div>
  )
}
