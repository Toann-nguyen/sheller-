import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

export const UploadFilePacking = () => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return <div className="flex flex-row items-center p-3 space-x-1">
        <span>{t("upload_file_packing")}: </span>
        <button className="flex flex-row items-center space-x-1">
            <IconBase icon='add-outline' size={'12px'} color={Colors.blue[400]} />
            <span className='text-lxs font-normal text-blue-400'>{t('upload')}</span>
        </button>
    </div>
}