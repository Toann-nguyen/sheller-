import { LeadLevelSetModel } from "core-model";
import { useSaleTrackingRuleContext } from "core-modules";
import { SaleTrackignRuleToSubjectWithTracking } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { DropdownSelectLevelSet } from "web-container";
import { ItemLevelSeting } from "../../components/general-setting/item-level";

export const ListLevelSetSet = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "sale_tracking_rule" });
    const { data } = useSaleTrackingRuleContext()

    const handleSelectLevelSet = (set: LeadLevelSetModel) => {
        if (data.hasTrackingRule.find(el => el.tracker_id == set.id)) return
        if (set) {
            let newRule = new SaleTrackignRuleToSubjectWithTracking()
            let defaultLevel = set.levels.find(el => el.is_default == 1)
            newRule.tracker_name = set.name
            newRule.tracker_id = set.id
            newRule.levels = set.levels
            newRule.default_level_id_import = defaultLevel?.id
            data.hasTrackingRule.push(newRule)
        }
    }

    return (
        <div className="w-full flex flex-col space-y-3">
            <div className="min-h-[120px] flex flex-col space-y-3">
                {data.hasTrackingRule && data.hasTrackingRule.length > 0 && data.hasTrackingRule.map((item, index) =>
                    <ItemLevelSeting key={index} item={item} />
                )}
                {data.hasTrackingRule && data.hasTrackingRule.length == 0 && <div className="flex flex-col flex-1 items-center justify-center">
                    <IconBase
                        icon="none-outline"
                        size={50}
                        color={Colors.gray[300]}
                    />
                    <span className="text-gray-300 text-lmd">{t("data_emty")}</span>
                </div>}
            </div>
            {data.hasTrackingRule.length == 0 && <DropdownSelectLevelSet
                template="add"
                onSelect={(levelset) => {
                    handleSelectLevelSet(levelset)
                }}
            />}
        </div>
    )
})