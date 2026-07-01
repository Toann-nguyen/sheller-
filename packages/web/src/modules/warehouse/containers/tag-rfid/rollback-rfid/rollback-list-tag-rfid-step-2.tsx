import { useRollbackRFIDContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemRollbackRFIDStep2 } from "src/modules/warehouse/components/rfid/rollback-rfid/item-rfid-step2";
import { CheckBox } from "web-components";

export const RollbackListTagRFIDStep2 = observer(() => {
    const [t] = useTranslation("tag-rfid", { keyPrefix: "rollback" });
    const { data } = useRollbackRFIDContext();

    const onSelectAll = (value) => {
        data.dataTags?.forEach(item => item.isSelect = value);
    }

    return <div className="w-full border-t flex flex-col">
        <div className="w-full flex flex-row items-center h-9 font-medium bg-gray-50">
            <div className="w-[20%] items-center flex flex-row flex-none px-3">
                <CheckBox size="xs" onChange={(value) => { onSelectAll(value) }}
                    checked={data.dataTags?.every(item => item.isSelect)}
                />
                <span >{t('tag_id')}</span>
            </div>
            <span className="w-[10%] flex justify-center flex-none px-3">{t('rollback')}</span>
            <span className="w-[10%] flex-none px-3">{t('quality')}</span>
            <span className="w-[15%] flex-none px-3">{t('allocation_last')}</span>
            <span className="w-[15%] flex-none px-3">{t('allocation_code')}</span>
            <span className="w-[15%] flex-none px-3">{t('import_code')}</span>
            <span className="w-[15%] flex-none px-3">{t('import_date')}</span>
        </div>
        <div className="h-[300px] overflow-y-auto">
            {data.dataTags?.map((item, index) =>
                <ItemRollbackRFIDStep2 key={index} item={item} />
            )}
        </div>
    </div>
});