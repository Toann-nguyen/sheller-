import { BUYER_FOR } from "core-model";
import { useCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { IconBase, RadioGroup } from "web-components";
import { BuyerSelectCompany } from "./buyer-select-company";
import { BuyerSelectRelationShip } from "./buyer-select-relationship";

export const BuyerForOption = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: 'create_order' });
    const { data } = useCretateOrderProductContext();

    const dataBuyerType = [
        { value: BUYER_FOR.ME, label: t("buyer_for_me") },
        { value: BUYER_FOR.OTHER, label: t("buyer_other") },
        { value: BUYER_FOR.BUSINESS, label: t("buyer_bussines") },
    ]

    useEffect(() => {
        if (data?.buyer_for === BUYER_FOR.ME) {
            data!.buyer_for_me = data.buyer
        }
    }, [data?.buyer_for])

    return <div className="w-7/12 flex flex-col p-3 space-y-1.5 border-r">
        <div className="flex flex-col space-x-1">
            <span className="text-gray-900 text-llg font-medium">{t("buyer_for")}:</span>
            <div>
                <RadioGroup
                    primary
                    data={dataBuyerType}
                    value={data?.buyer_for}
                    onChange={(value) => data!.buyer_for = value}
                />
            </div>
        </div>
        <div>
            {data?.buyer_for === BUYER_FOR.ME &&
                <div className="flex flex-col space-y-1">
                    <span className="text-gray-900 font-medium">{data?.buyer_for_me?.name}</span>
                    <div className="flex flex-row space-x-1 items-center">
                        <IconBase icon="call-outline" size={16} />
                        {data?.buyer_for_me?.phone &&
                            <span className="text-gray-700">{data?.buyer_for_me?.phone}</span>
                        }
                        {!data?.buyer?.phone &&
                            <span className="text-red-300">{t("no_phone")}</span>
                        }
                    </div>
                    <div className="flex flex-row space-x-1 items-start">
                        <IconBase icon="location-outline" size={16} />
                        <div className="flex flex-col -mt-1">
                            {!data?.buyer_for_me?.address &&
                                <span className="text-red-300">{t("no_address")}</span>
                            }
                            {data?.buyer_for_me?.address &&
                                <>
                                    <span className="text-gray-700">{data?.buyer_for_me?.address?.address}</span>
                                    <span className="text-gray-700">{data?.buyer_for_me?.address?.ward}, {data?.buyer_for_me?.address?.district}, {data?.buyer_for_me?.address?.province}</span>
                                </>
                            }
                        </div>
                    </div>
                </div>
            }
            {data?.buyer_for === BUYER_FOR.OTHER &&
                <BuyerSelectRelationShip />
            }
            {data?.buyer_for === BUYER_FOR.BUSINESS &&
                <BuyerSelectCompany />
            }
        </div>
    </div>
})