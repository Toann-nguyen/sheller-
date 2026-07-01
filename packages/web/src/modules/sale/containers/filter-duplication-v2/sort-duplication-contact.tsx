import { DuplicationContactContextType } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectSortDuplicationContact } from "./select-sort-duplication-contact";

export const SortDuplicationContact = observer(({context}) => {
    const [t, i18n, ready] = useTranslation('filter-contact');
    const { filter, onRefresh, data } = useContext(
        context
    ) as DuplicationContactContextType;
    
    return (
        <div className='flex flex-col w-full h-auto px-3 border-t border-gray-100 py-2.5'>
            {/* {(isShowFilter || filter?.users?.length! > 0) && ( */}
                <div className='flex flex-row items-center mb-2'>
                    <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                    <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('action_by')}:</span>
                    <div className='flex flex-row space-x-1 items-center'>
                        <SelectSortDuplicationContact />
                    </div>
                </div>
            {/* )} */}
        </div>
    );
});
