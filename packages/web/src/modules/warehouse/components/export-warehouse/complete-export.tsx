import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const CompleteExport = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className="w-[183px] h-[52px] py-[2px] px-[2px] absolute top-16 right-1/3 border-2 border-red-300 rounded-[2px] origin-bottom -rotate-12">
            <div className="w-full h-full flex justify-center items-center border border-red-300 rounded-[2px]">
                <span className="font-medium text-xl text-red-300 uppercase">{t('completed')}</span>
            </div>
        </div>
    );
})