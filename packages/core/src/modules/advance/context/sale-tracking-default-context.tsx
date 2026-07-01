

import { observer } from "mobx-react";
import React, { useContext, useMemo, useState } from "react";
import { AddvanceSettingAPI, DataSaleTrackingRule, SaleTrackignRuleToSubjectWithTracking, SystemAPI } from '../../../based/servers';
import { ResponseUseCase, SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT } from "../../../models";

// export class ContactLevelStatusContextType extends IBaseContextType<LeadLevelSetModel, FilterContactLevelSetType> {

// }

export const SaleTrackingRuleContext = React.createContext<SaleTrackingRuleContextType>({
    data: new DataSaleTrackingRule(),
    onSubmit: () => new Promise<any>(() => { }),
    onClear: () => { }
})

export type SaleTrackingRuleContextType = {
    data: DataSaleTrackingRule
    onSubmit: () => Promise<ResponseUseCase<any>>;
    onClear: () => void
}

export function useSaleTrackingRuleContext(): SaleTrackingRuleContextType {
    return useContext(SaleTrackingRuleContext)
}

interface IProps {
    children: React.ReactNode
}

export const SaleTrackingRuleContextProvider = observer(({ children }: IProps) => {
    const zoomUsValue = useProviderSaleTracking(SaleTrackingRuleContext)
    return <SaleTrackingRuleContext.Provider value={zoomUsValue}>{children}</SaleTrackingRuleContext.Provider>
})

function useProviderSaleTracking(context): SaleTrackingRuleContextType {
    // const { isCreate, setCreate, itemUpdate, setItemUpdate } = useContext(context) as ContactLevelStatusContextType
    const [data, setData] = useState<DataSaleTrackingRule>(new DataSaleTrackingRule())

    const onClear = () => {
        setData(new DataSaleTrackingRule())
    }



    const getSettingSaleTrackingRule = async () => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let resAapi = await SystemAPI.getSaleTrackingRule();
        if (resAapi.Status) {
            res.status = true
            res.data = resAapi.Data.data
            res.message = resAapi.Message
        }
        res.message = resAapi.Message
        return res
    }


    const initData = async () => {
        data.isLoading = true
        let setting = await getSettingSaleTrackingRule()
        if (setting.status) {
            data.duplicationRule.appear_times_value = setting.data?.value["sales.tracking-rules.lead_duplication"]?.duplication_rules?.appear_times?.value
            data.duplicationRule.appear_times_unit = setting.data?.value["sales.tracking-rules.lead_duplication"]?.duplication_rules?.appear_times?.unit
            data.duplicationRule.different_products = setting.data?.value["sales.tracking-rules.lead_duplication"]?.duplication_rules?.different_products
            data.duplicationRule.update_imported_at = setting.data?.value["sales.tracking-rules.lead_duplication"]?.update_imported_at
            data.duplicationRule.is_greatter_one = setting.data?.value["sales.tracking-rules.lead_duplication"]?.duplication_rules?.appear_times ? 1 : 0

            data.noTrackingRule.tracking_set_import_option = setting.data?.value["sales.tracking-rules.no_tracker_rules"]?.tracker_for_importing?.use_tracker
            data.noTrackingRule.tracker_id = setting.data?.value["sales.tracking-rules.no_tracker_rules"]?.tracker_for_importing?.tracker_id
            data.noTrackingRule.default_level_id_import = setting.data?.value["sales.tracking-rules.no_tracker_rules"]?.default_level_id_import
            data.noTrackingRule.default_date_import = setting.data?.value["sales.tracking-rules.no_tracker_rules"]?.default_date_import
            data.noTrackingRule.tracking_mode = setting.data?.value["sales.tracking-rules.no_tracker_rules"]?.tracking_mode

            if (setting.data?.value["sales.tracking-rules.has_tracker_rules"] && setting.data?.value["sales.tracking-rules.has_tracker_rules"].length > 0) {
                let trackerIds = setting.data?.value["sales.tracking-rules.has_tracker_rules"].map(item => item.tracker_id)
                let resData = await AddvanceSettingAPI.getLeadLevelStatus({ lead_level_group_id: trackerIds.join(",") })
                if (resData.Status) {
                    data.hasTrackingRule = setting.data?.value["sales.tracking-rules.has_tracker_rules"].map(item => {
                        let levelStatuses = resData.Data.data.filter(el => el.lead_level_group_id == item.tracker_id)
                        let newLevelSet = new SaleTrackignRuleToSubjectWithTracking()
                        newLevelSet.tracker_name = item.tracker_name
                        newLevelSet.tracker_id = item.tracker_id
                        newLevelSet.levels = levelStatuses
                        newLevelSet.default_level_id_import = item.default_level_id_import
                        newLevelSet.default_level_import_type = item.default_level_import_type
                        return newLevelSet
                    })

                }
            }
        }
        data.isLoading = false;
    }

    useMemo(async () => {
        await initData()
    }, [])

    const onSubmit = async (): Promise<ResponseUseCase<any>> => {
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: undefined
        }

        let param = {
            "sales.tracking-rules.lead_duplication": {
                "duplication_rules": {
                    "appear_times": data.duplicationRule.is_greatter_one ?
                        {
                            "value": data.duplicationRule.appear_times_value,
                            "unit": data.duplicationRule.appear_times_unit
                        } :
                        undefined,
                    "different_products": data.duplicationRule.different_products
                },
                "update_imported_at": data.duplicationRule.update_imported_at
            },
            "sales.tracking-rules.no_tracker_rules": {
                "tracker_for_importing": {
                    "use_tracker": data.noTrackingRule.tracking_set_import_option,
                    "tracker_id": Boolean(data.noTrackingRule.tracking_set_import_option) ? data.noTrackingRule.tracker_id : null
                },
                "default_level_id_import": Boolean(data.noTrackingRule.tracking_set_import_option) ? data.noTrackingRule.default_level_id_import : null,
                "default_date_import": data.noTrackingRule.default_date_import,
                "tracking_mode": data.noTrackingRule.tracking_mode
            },
            "sales.tracking-rules.has_tracker_rules": data.hasTrackingRule.map(item => {
                return {
                    "tracker_id": item.tracker_id,
                    "tracker_name": item.tracker_name,
                    "default_level_import_type": item.default_level_import_type,
                    "default_level_id_import": item.default_level_import_type === SALE_TRACKING_RULE_DEFAULT_IMPORT_CONTACT.DEFAULT ? item.default_level_id_import : null
                }
            })
        }

        let resApi = await SystemAPI.createSaleTrackingRule(param);
        if (resApi.Status) {
            res.status = true;
            res.message = resApi.Message;
            return res;
        }
        res.message = resApi.Message;
        return res;
    }

    return {
        data: data,
        onSubmit: onSubmit,
        onClear: onClear
    }
}

