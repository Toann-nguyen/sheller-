import { ContactModel, CustomerModel } from "core-model";
import { useCreateMeetupContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectContactOrCustomerContainer } from "src/based/containers/select-contact-or-customer";
import { IconBase } from "web-components";

export const SelectContactCustomer = observer(() => {
    const { t } = useTranslation('meet-up', { keyPrefix: 'modal_create_meetup' });
    const { data } = useCreateMeetupContext()
    return <div className="flex flex-col space-y-2 w-1/2">
        <span className="text-llg font-medium">{t("meetup")}</span>
        <SelectContactOrCustomerContainer
            disabled={data?.disableSelectTarget}
            onSelect={(value, type) => {
                if (type === "lead") {
                    data!.customer = undefined;
                    data!.contact = value as ContactModel;
                }
                if (type === "customer") {
                    data!.contact = undefined;
                    data!.customer = value as CustomerModel;
                }
            }}
            item={data?.contact || data?.customer}
        >
            <div>
                {!data?.customer && !data?.contact &&
                    <button className="w-[260px] h-[92px] flex flex-row items-center justify-center text-gray-500 border-dash gap-2 border border-gray-100">
                        <IconBase icon="addcontact-outline" size={40} color={"currentColor"} />
                        <span className="font-normal text-llg ">{t("select_contact_customer")}</span>
                    </button>
                }
                {data?.customer &&
                    <div className="relative">
                        <div className="bg-gray-50 p-3"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <span className="text-llg font-medium">{data.customer.fullname}</span>
                            {data.customer.address &&
                                <div className="flex flex-row space-x-1 text-gray-700">
                                    <IconBase icon="location-outline" size={16} />
                                    <span>{data.customer.address}</span>
                                </div>
                            }
                            <div className="flex flex-row space-x-6 text-gray-700">
                                {data.customer.phone_number &&
                                    <div className="flex flex-row space-x-1">
                                        <IconBase icon="call-outline" size={16} />
                                        <span>{data.customer.phone_number}</span>
                                    </div>
                                }
                                {data.customer.email &&
                                    <div className="flex flex-row space-x-1">
                                        <IconBase icon="mail-outline" size={16} />
                                        <span>{data.customer.email}</span>
                                    </div>
                                }
                            </div>
                        </div>
                        {!data?.disableSelectTarget &&
                            <button className="absolute right-3 top-3 z-20"
                                onClick={(e) => e.preventDefault()}
                            >
                                <span className="text-blue-400">{t("change")}</span>
                            </button>
                        }
                    </div>
                }
                {data?.contact &&
                    <div className="relative">
                        <div className="bg-gray-50 p-3"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <span className="text-llg font-medium">{data.contact.fullname}</span>
                            {data.contact.address &&
                                <div className="flex flex-row space-x-1 text-gray-700">
                                    <IconBase icon="location-outline" size={16} />
                                    <span>{data.contact.address}</span>
                                </div>
                            }
                            <div className="flex flex-row space-x-6 text-gray-700">
                                {data.contact.phone_number &&
                                    <div className="flex flex-row items-center space-x-1">
                                        <IconBase icon="call-outline" size={16} />
                                        <span>{data.contact.phone_number}</span>
                                    </div>
                                }
                                {data.contact.email &&
                                    <div className="flex flex-row items-center space-x-1">
                                        <IconBase icon="mail-outline" size={16} />
                                        <span>{data.contact.email}</span>
                                    </div>
                                }
                            </div>
                        </div>
                        {!data?.disableSelectTarget &&
                            <button className="absolute right-3 top-3 z-20"
                                onClick={(e) => e.preventDefault()}
                            >
                                <span className="text-blue-400">{t("change")}</span>
                            </button>
                        }
                    </div>
                }
            </div>
        </SelectContactOrCustomerContainer>
        {data?.errorTarget &&
            <span className="text-red-400">{t("data?.errorTarget")}</span>
        }
    </div>
})