import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import { Icon } from "@mdi/react";
import { useDetailImportWarehousesContext } from "core-modules";
import { IMPORT_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { OptionPack } from "./option-pack";
import { OptionPeriodical } from "./option-periodical";
import { OptionTransition } from "./option-transition";

interface IProps {

}

export const TypeOptionDetailImport = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()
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

    return (
        <div className="w-full flex flex-col ">
            <span className="text-black font-medium">{t("option_import")}:</span>
            <div className="flex flex-col">
                {dataPlace.map((item, index) =>
                    <div key={index}>
                        <button
                            disabled={(detail?.step !== 1) ? true : false}
                            className="flex items-center h-7 justify-start space-x-2" key={index}>
                            {item.type !== detail.type ?
                                <Icon path={mdiRadioboxBlank}
                                    size={"16px"} color={Colors.gray[700]}
                                />
                                :
                                <Icon path={mdiRadioboxMarked}
                                    size={"16px"} color={Colors.blue[600]}
                                />
                            }
                            <span className="text-black text-lmd">{item.label}</span>
                        </button>

                        {item.type === detail.type && detail.type === IMPORT_TYPE.IMPORT_PERIODICAL &&
                            <OptionPeriodical />
                        }
                        {item.type === detail.type && detail.type === IMPORT_TYPE.TRANSITION &&
                            <OptionTransition />
                        }
                        {item.type === detail.type && detail.type === IMPORT_TYPE.IMPORT_ROLLBACK &&
                            <div></div>
                        }
                        {item.type === detail.type && detail.type === IMPORT_TYPE.IMPORT_PACK &&
                            <OptionPack />
                        }
                        {item.type === detail.type && detail.type === IMPORT_TYPE.OTHER &&
                            <div></div>
                        }
                    </div>
                )}
            </div>
        </div>
    );
})