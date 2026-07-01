import { useTranslation } from "react-i18next";

export const ListCommonPolicies = () => {
    const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

    const sampleData = [
        {
            id: 1,
            name: 'SĐT',
            fee: 0,
            unit: 'USD'
        },
        {
            id: 1,
            name: 'SĐT',
            fee: 0,
            unit: 'USD'
        },
    ]

    return (
        <div className="flex flex-col w-full">
            <div className="flex flex-row w-full h-8 items-center bg-gray-50 text-gray-900 font-medium text-lmd">
                <span className="w-[86px] px-3 flex-none">STT</span>
                <span className="flex-1">{t("contract_type")}</span>
                <span className="flex-1">{t("service_fee")}</span>
                <span className="flex-1">{t("unit")}</span>
            </div>
            <div className="flex flex-col">
                {sampleData.map((item, index) => (
                    <div key={index} className="flex flex-row w-full h-8 items-center border-b border-gray-100">
                        <span className="w-[86px] px-3 flex-none">{index + 1}</span>
                        <span className="flex-1">{item.name}</span>
                        <span className="flex-1">{item.fee}</span>
                        <span className="flex-1">{item.unit}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
