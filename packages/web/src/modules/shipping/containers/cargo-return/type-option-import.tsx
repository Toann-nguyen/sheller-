import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { RETURN_OBJ_TYPE } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";

interface IProps {
}

export const TypeOptionImport = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext();

    const dataPlace = [
        {
            key: 1,
            label: t('periodical'),
            type: IMPORT_TYPE.IMPORT_PERIODICAL
        },
        {
            key: 2, label: t('transition'),
            type: IMPORT_TYPE.TRANSITION
        },
        {
            key: 3, label: t('import_rollback'),
            type: IMPORT_TYPE.IMPORT_ROLLBACK,
        },
        {
            key: 4, label: t('import_pack'),
            type: IMPORT_TYPE.IMPORT_PACK,
        },
        {
            key: 5, label: t('import_other'),
            type: IMPORT_TYPE.OTHER,
        },
    ]
    useEffect(() => {
        data.type = IMPORT_TYPE.IMPORT_ROLLBACK
        data.return_object_type = RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR
    }, [data.type])

    return (
        <div className="w-full flex flex-col ">
            <span className="text-black font-medium">{t("option_import")}:</span>
            <div className="flex flex-col">
                {dataPlace.map((item, index) =>
                    <div key={index}>
                        <button
                            onClick={() => {
                            }}
                            disabled={(data?.step !== 1) ? true : false}
                            className="flex items-center h-7 justify-start space-x-2" key={index}>
                            {item.type !== data.type ?
                                <Icon path={mdiRadioboxBlank}
                                    size={"16px"} color={Colors.gray[300]}
                                />
                                :
                                <Icon path={mdiRadioboxMarked}
                                    size={"16px"} color={Colors.blue[600]}
                                />
                            }
                            <span className={item.type == data.type ? "text-black text-md" : "text-gray-400 text-md"}>{item.label}</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
})