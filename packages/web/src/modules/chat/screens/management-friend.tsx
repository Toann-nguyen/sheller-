import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
import { ListManagementFriendContainer } from '../containers/management-friend/list';



export const ManagementFriendScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('friend-queue');

    return (
        <div className=' w-full h-full'>
            <div className=' px-3 py-[14px] border-b font-medium text-llg '>
                {t("management_friend")}
            </div>
            <div className=' space-x-3 px-3 py-1 bg-gray-50 text-lxs w-full flex flex-row justify-end '>
                <span className=' lowercase'>01-03 của 03 {t("customer")}</span>
                <IconBase icon='arrowleft' size={16} />
                <IconBase icon='arrowright' size={16} />
            </div>
            <ListManagementFriendContainer />
        </div>
    )
})
