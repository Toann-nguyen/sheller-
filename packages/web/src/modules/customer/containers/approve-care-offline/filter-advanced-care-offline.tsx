
import { ApproveCareOfflineContactContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";


export const FilterAdvancedCareOfflineCusstomer = observer(({ context }) => {
    const [t, i18n, ready] = useTranslation('approve-care-offline');
    const { filter, onRefresh, data } = useContext(
        context
    ) as ApproveCareOfflineContactContextType;

    return (
        <div className='flex flex-col w-full h-auto px-3 '>
            <div className='flex flex-row items-center py-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('status')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                </div>
            </div>
            <div className='flex flex-row items-center py-2'>
                <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('action_by')}:</span>
                <div className='flex flex-row space-x-1 items-center'>
                </div>
            </div>
        </div>
    );
});
