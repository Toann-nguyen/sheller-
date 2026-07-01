import { SHIPPING_TO_TYPE } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const InforShippingTo = observer(({ data }) => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    return <>
        {data?.shipping_to_type == SHIPPING_TO_TYPE.WAREHOUSE &&
            <div className="flex flex-col p-3">
                <div className="flex flex-col bg-gray-50 p-3 py-2 rounded space-y-1">
                    <span className="text-lmd text-gray-900 font-medium">{data?.shipping_to_warehouse?.name}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_warehouse?.address}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_warehouse?.ward?.name}, {data?.shipping_to_warehouse?.district?.name}, {data?.shipping_to_warehouse?.province?.name}</span>
                </div>
            </div>
        }
        {data?.shipping_to_type == SHIPPING_TO_TYPE.POS &&
            <div className="flex flex-col p-3">
                <div className="flex flex-col bg-gray-50 p-3 py-2 rounded space-y-1">
                    <span className="text-lmd text-gray-900 font-medium">{data?.shipping_to_pos?.name}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_pos?.phone_number}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_pos?.address}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_pos?.ward}, {data?.shipping_to_pos?.district}, {data?.shipping_to_pos?.province}</span>
                </div>
            </div>
        }
        {data?.shipping_to_type == SHIPPING_TO_TYPE.RELATIONSHIP &&
            <div className="flex flex-col p-3">
                <div className="flex flex-col bg-gray-50 p-3 py-2 rounded space-y-1">
                    <span className="text-lmd text-gray-900 font-medium">{data?.shipping_to_relationship?.name}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_relationship?.phone_number}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_relationship?.address}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_relationship?.ward}, {data?.shipping_to_relationship?.district}, {data?.shipping_to_relationship?.province}</span>
                </div>
            </div>
        }
        {data?.shipping_to_type == SHIPPING_TO_TYPE.COMPANY &&
            <div className="flex flex-col p-3">
                <div className="flex flex-col bg-gray-50 p-3 py-2 rounded space-y-1">
                    <span className="text-lmd text-gray-900 font-medium">{data?.shipping_to_company?.company_name}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_company?.phone_number}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_company?.address}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_company?.ward}, {data?.shipping_to_company?.district}, {data?.shipping_to_company?.province}</span>
                </div>
            </div>
        }

        {data?.shipping_to_type == SHIPPING_TO_TYPE.ADDRESS &&
            <div className="flex flex-col p-3">
                <div className="flex flex-col bg-gray-50 p-3 py-2 rounded space-y-1">
                    <span className="text-lmd text-gray-900 font-medium">{data?.shipping_to_address?.name}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_address?.phone_number}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_address?.address}</span>
                    <span className="text-lmd text-gray-700">{data?.shipping_to_address?.ward}, {data?.shipping_to_address?.district}, {data?.shipping_to_address?.province}</span>
                </div>
            </div>
        }
    </>
})