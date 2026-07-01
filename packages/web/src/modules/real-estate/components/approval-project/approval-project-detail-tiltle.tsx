import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, IconBase } from "web-components";

export const ApprovalProjectDetailTile = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });

  return <div className="text-lmd text-gray-700">
    <div className="h-8 flex-none flex items-center justify-between px-3 border-b border-gray-200">
      <div className="flex items-center gap-2 text-llg text-blue-600 font-medium">
        <IconBase icon="infor-outline" size={20} color="currentColor" />
        <span>{t('project_information')}</span>
      </div>
      <div className="flex items-center gap-2 cursor-pointer hover:text-red-300">
        <IconBase icon="close-outline" size={16} color="currentColor" />
        <span>{t('cancel_project')}</span>
      </div>
    </div>
    <div className="p-3">
      <div className="w-full flex flex-col gap-1 p-3 border border-dashed border-blue-300">
        <span className="text-llg font-medium">{t('approval_project')} ?</span>
        <span className="text-lxs text-gray-500">{t('this_project_requires_your_approval_to_continue_processing')}</span>
        <div className="flex items-center gap-2 mt-1">
          <ButtonBase
            iconLeft="close-outline"
            label={t('refuse')!}
            template="ActionOrangeOutline"
            size="xs"
            className="w-[114px] flex-none rounded-sm"
          />
          <ButtonBase
            iconLeft="done-outline"
            label={t('agree')!}
            template="ActionBlueOutline"
            size="xs"
            className="w-[114px] flex-none rounded-sm"
          />
        </div>
      </div>
    </div>
  </div>
})
