import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
  label: string;
  icon: string;
  subLabel?: React.ReactNode;
  rightContent?: React.ReactNode;
}
export const LabelItemProjectDetail = observer(({ label, icon, rightContent, subLabel }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" })
  return (
    <div className="h-8 flex-none flex items-center justify-between gap-3 px-3 py-1 border-b border-gray-200">
      <div className="h-full flex items-center gap-1.5 text-llg text-blue-600 font-medium w-full ">
        <IconBase icon={icon} size={20} color={"currentColor"} />
        <span>{t(label)}</span>
        {subLabel && subLabel}
      </div>
      <div className="flex-none">
        {rightContent}
      </div>
    </div>
  )
})
