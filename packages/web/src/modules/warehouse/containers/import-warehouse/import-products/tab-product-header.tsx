import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { CheckBox, IconBase } from "web-components";

export const TabProductHeaderContainer = () => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className="w-full flex flex-row justify-end h-[44px] px-3 py-3 border-b-[1px] border-gray-100">
            <div className="flex flex-row items-center space-x-4">
                <div className="flex flex-row items-center space-x-1">
                    <CheckBox />
                    <span className='text-md font-normal'>{t('product_separation')}</span>
                </div>
                <div className="flex flex-row items-center space-x-1">
                    <IconBase icon='add-outline' size={'12px'} color={Colors.blue[400]} />
                    <span className='text-lxs font-normal text-blue-400'>{t('import_file_product')}</span>
                </div>
                <div className="flex flex-row items-center space-x-1">
                    <span className='text-xs font-normal text-blue-400'>{t('download_file_template')}</span>
                </div>
            </div>
        </div>
    );
}