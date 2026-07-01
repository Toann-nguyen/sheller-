import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const RFIDFilterDefault = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "list" });


    const onSelectStatus = (key) => {
        // if (!filter.status) {
        //     filter.status = key;
        // } else {
        //     if (filter?.status?.includes(key)) {
        //         let index = filter.status.indexOf(`${key},`)
        //         filter.status = index >= 0 ? filter.status.replace(`${key},`, '') : filter.status.replace(key, '')
        //     } else {
        //         filter.status = `${filter.status},${key}`;
        //     }
        // }
        // onRefresh();
    }

    return (
        <div className='flex flex-col w-full h-auto px-3 border-t-[1px] border-gray-100 pt-[10px]'>
            <div className='flex flex-row items-center mb-2'>
                <IconBase icon='diamond-outline' size={12} color={Colors.gray[500]} />
                <span className='text-lmd text-gray-500 ml-[2px] mr-3'>{t('warehouse')}:</span>
                <div className='flex flex-row items-center space-x-2'>

                </div>
            </div>
        </div>
    );
});
