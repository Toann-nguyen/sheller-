import { mdiRadioboxBlank, mdiRadioboxMarked } from "@mdi/js";
import Icon from "@mdi/react";
import { SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT } from "core-model";
import { useSaleTrackingRuleContext } from "core-modules";
import { SaleTrackignRuleToSubjectWithTracking } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { SelectLevelStatus } from "./select-level-status";


interface Iprops {
    item: SaleTrackignRuleToSubjectWithTracking
}

export const ItemLevelSeting = observer(({ item }: Iprops) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "sale_tracking_rule" });
    const { data } = useSaleTrackingRuleContext()
    const dataOption = [
        {
            type: SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT.IMPORT_VALUE,
            label: t("tracking_input_value")
        },
        {
            type: SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT.DEFAULT,
            label: t("system_default")
        },
    ]

    return (
        <div className="w-full flex flex-row justify-between  bg-blue-50 p-3 group2 hover:shadow-md">
            <div className="flex flex-col space-y-3">
                <span className="text-llg font-medium">{item.tracker_name || "thanh dep trai"}</span>
                <div className="flex flex-row items-start space-x-3">
                    <span className="text-lmd">{t("default_import_tracking")}</span>
                    <div className="flex flex-col space-y-2">
                        {dataOption.map((opt, index) =>
                            <div key={index}>
                                <button
                                    className="flex flex-row items-center"
                                    onClick={() => {
                                        item.default_level_import_type = opt.type
                                    }}
                                >
                                    <Icon path={item.default_level_import_type === opt.type ? mdiRadioboxMarked : mdiRadioboxBlank}
                                        size={"16px"}
                                        color={item.default_level_import_type === opt.type ? Colors.blue[700] : Colors.gray[400]}
                                        style={{ marginRight: 8 }}
                                    />
                                    {opt.type == SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT.IMPORT_VALUE &&
                                        <div className="flex flex-row items-center text-lmd">
                                            <span>{opt.label}</span>
                                        </div>
                                    }
                                    {opt.type == SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT.DEFAULT &&
                                        <div className="flex flex-row items-center space-x-1 text-lmd">
                                            <span>{opt.label}</span>
                                            <SelectLevelStatus
                                                data={item.levels || []}
                                                levelId={item.default_level_id_import}
                                                onSelect={(level) => { item.default_level_id_import = level.id }}
                                            />
                                        </div>
                                    }
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div
                onClick={() => {
                    data.hasTrackingRule = data.hasTrackingRule.filter(el => el.tracker_id != item.tracker_id)
                }}
                className="group2-hover:visible invisible flex items-center cursor-pointer">
                <IconBase icon="delete-outline" size={"16px"} color={Colors.gray[500]} />
            </div>
        </div>
    )
})