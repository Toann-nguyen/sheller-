
import { ContactModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
interface IProps {
    contact?: ContactModel;
}

export const CampaignInteract = observer(({ contact }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    return (
        <div className="flex flex-col py-2">
            <div className="flex flex-row bg-blue-50 w-full p-2">
                <div className="w-4/12">
                    <span className="text-lmd">{t("channel")}</span>
                </div>
                <div className="w-4/12">
                    <span className="text-lmd">{t("time")}</span>
                </div>
                <div className="w-4/12">
                    <span className="text-lmd">{t("promotion_tempalte")}</span>
                </div>
                <div className="w-4/12">
                    <span className="text-lmd">{t("campaign")}</span>
                </div>
            </div>
            <div className="flex flex-col">
                {Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="flex flex-row w-full p-2 border-b">
                        <div className="w-4/12 flex flex-row space-x-2 items-center">
                            <img src="/images/icons-new/icon-facebook.png" className="w-5 h-5 flex-none rounded" />
                            <span className="text-lmd">Email</span>
                        </div>
                        <div className="w-4/12">
                            <span className="text-lmd">2021-09-01</span>
                        </div>
                        <div className="w-4/12">
                            <span className="text-lmd">Promotion</span>
                        </div>
                        <div className="w-4/12">
                            <span className="text-lmd">Campaign</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
})