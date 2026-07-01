import { formatDateString } from "core-common";
import { CustomerModel } from "core-model";
import { useTranslation } from "react-i18next";
import { TextIcon } from "src/based/components/common/text-icon";
import { IconBase } from "web-components";

interface IProps {
    item: CustomerModel;
}
export const ItemCustomerDashboard = ({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact');
    return <div className="flex flex-col p-3 w-full cursor-pointer hover:shadow-lg"
        onClick={() => { window.open(`/sale/contacts/${item.id}`, '_blank') }}
    >
        <div className="flex flex-row space-x-2">
            <span className="font-medium">{item.fullname}</span>
            {item.trackers?.map((el, index) => (
                <span key={index} className='text-llg font-medium text-blue-600'>
                    {index == 0 && " - "} {el.current_level?.short_name} {index < Number(item.trackers?.length) - 1 && ','}
                </span>
            ))}
        </div>
        <div className="flex flex-row w-full">
            <div className="flex flex-col  w-1/3">
                {(item.phone_default || item.phone_number) &&
                    <TextIcon icon="call-outline" label={item.phone_default || item.phone_number || ""} />
                }
                {(item.email_default || item.email) &&
                    <TextIcon icon="mail-outline" label={item.email_default || item.email || ""} />
                }
            </div>
            {item.latest_care_at &&
                <div className="w-1/3 flex flex-row items-center space-x-2">
                    <IconBase icon="lastupdate-outline" size={16} />
                    <span>{t("last_time")}: {formatDateString(item.latest_care_at)}</span>
                </div>
            }
        </div>
    </div>
}