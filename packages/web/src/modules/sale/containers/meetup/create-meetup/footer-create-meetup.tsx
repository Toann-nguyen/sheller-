import { useCreateMeetupContext, useManagementMeetupContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
interface IProps {
    onClose?: () => void;
}
export const FooterCreateMeetup = observer(({ onClose }: IProps) => {
    const { t } = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { setAdd, onRefresh } = useManagementMeetupContext()
    const { submit } = useCreateMeetupContext();
    const onSubmit = async () => {
        showLoading()
        let res = await submit(true)
        hideLoading();
        if (res.Status) {
            Toast(t("create_meetup_success"), "success")
            setAdd(false)
            onRefresh();
            onClose && onClose()
        } else {
            Toast(res.Message, "error")
        }
    }

    return <div className='h-[52px] px-3 gap-3 flex justify-end items-center border-y flex-none text-llg font-medium border-gray-100'>
        <ButtonBase
            label={t("button_cancel")!}
            onClick={() => {
                setAdd(false)
                onClose && onClose()
            }}
            template="ActionBlueNoBorder"
            size="xs"
        />
        <ButtonBase
            label={t("add_new")!}
            onClick={onSubmit}
            template="ActionBlue"
            iconLeft="add-outline"
            size="xs"
        />
    </div>
})