import { ContactModel, CustomerModel } from "core-model";
import { useCameraAIContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectContactOrCustomerContainer } from "src/based/containers/select-contact-or-customer";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, RadioGroup } from "web-components";

interface IProps {
    itemPeopleEdit: any;
    close: () => void;
}
export const AddPeopleUnknown = observer(({ itemPeopleEdit, close }: IProps) => {
    const [t] = useTranslation("camera-ai", { keyPrefix: "tracking" });
    const [newContact, setNewContact] = useState<1 | 2>(1);
    return <div className="bg-gray-50 mx-3 mb-3">
        <div className="p-3 flex flex-row space-x-3 w-full">
            <img src={itemPeopleEdit.image}
                className="aspect-square h-[230px] flex-none object-cover"
            />
            <div className="space-y-1 w-full">
                <span>{t("you_see_it_a_new_customer")}</span>
                <RadioGroup
                    onChange={(value) => { setNewContact(value) }}
                    data={[{
                        value: 1,
                        label: t("yes")!,
                    },
                    {
                        value: 2,
                        label: t("no")!,
                    }
                    ]}
                    value={newContact}
                />
                {newContact === 1 &&
                    <AddContactFromUnknown itemPeopleEdit={itemPeopleEdit} close={close} />
                }
                {newContact === 2 &&
                    <AddPeopleWithContact itemPeopleEdit={itemPeopleEdit} close={close} />
                }
            </div>
        </div>
    </div>
})

interface IAddProps {
    itemPeopleEdit: any;
    close: () => void;
}

const AddContactFromUnknown = observer(({ itemPeopleEdit, close }: IAddProps) => {
    const [t] = useTranslation("camera-ai", { keyPrefix: "tracking" });
    const [type, setType] = useState<"lead" | "customer">("lead");
    const [firstname, setFirstname] = useState<string>();
    const [middlename, setMiddlename] = useState<string>();
    const [lastname, setLastname] = useState<string>();
    const [phone, setPhone] = useState<string>();
    const [email, setEmail] = useState<string>();
    let { onCreateWithHash } = useCameraAIContext();
    const { cameraAIStore } = useCoreStores();

    const onSubmit = async () => {
        showLoading()
        let param = {
            firstname,
            middlename,
            lastname,
            phone_list: [phone],
            email_list: [email],
            type
        }

        await onCreateWithHash(itemPeopleEdit, param, type);
        hideLoading()

        close();
    }

    const onRemove = () => {
        cameraAIStore.unknownPeoples = cameraAIStore.unknownPeoples.filter((item) => item.unknownId !== itemPeopleEdit.unknownId);
        close();
    }

    return <div className="w-full h-full">

        <div className="flex flex-col space-y-1">
            <span>{t("please_enter_information")}</span>
            <RadioGroup
                value={type}
                onChange={(value) => { setType(value) }}
                data={[{
                    value: "lead",
                    label: t("contact")!,
                },
                {
                    value: "customer",
                    label: t("customer")!,
                }
                ]}
            />
            <div className="flex flex-col bg-gray-100 space-y-2 p-3">
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[70px] text-right">{t("fullname")}:</span>
                    <input type="text" className="focus:outline-none border-b w-16 bg-transparent" placeholder={t("firstname")!}
                        onChange={(e) => setFirstname(e.target.value)}
                        value={firstname}
                    />
                    <input type="text" className="focus:outline-none border-b w-16 bg-transparent" placeholder={t("middle_name")!}
                        onChange={(e) => setMiddlename(e.target.value)}
                        value={middlename}
                    />
                    <input type="text" className="focus:outline-none border-b w-16 bg-transparent" placeholder={t("lastname")!}
                        onChange={(e) => setLastname(e.target.value)}
                        value={lastname}
                    />
                </div>
                <div className="flex flex-row items-center">
                    <span className="w-[70px] text-right mr-2">{t("phone")}:</span>
                    <input type="text"
                        className="focus:outline-none border-b bg-transparent"
                        placeholder={t("enter_phone")!}
                        onChange={(e) => setPhone(e.target.value)}
                        value={phone}
                    />
                </div>
                <div className="flex flex-row items-center">
                    <span className="w-[70px] text-right mr-2">{t("email")}:</span>
                    <input type="text"
                        className="focus:outline-none border-b bg-transparent"
                        placeholder={t("enter_email")!}
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                    />
                </div>
            </div>
        </div>
        <div className="border-t h-[52px] flex flex-row items-center justify-end space-x-2 px-3">
            <ButtonBase label={t("skip")!} size="xs" template="ActionBgNone"
                onClick={close}
            />
            <ButtonBase label={t("delete")!} size="xs" template="ActionOrange"
                onClick={onRemove}
            />
            <ButtonBase label={t("apply")!} size="xs" template="ActionBlue"
                onClick={onSubmit}
            />
        </div>
    </div>
})

const AddPeopleWithContact = observer(({ itemPeopleEdit, close }: IAddProps) => {
    const [t] = useTranslation("camera-ai", { keyPrefix: "tracking" });
    const [customer, setCustomer] = useState<CustomerModel | ContactModel>();
    const [type, setType] = useState<"lead" | "customer">();
    let { onUpdateHash } = useCameraAIContext();
    const { cameraAIStore } = useCoreStores();
    const onSubmit = async () => {
        if (customer && type) {
            showLoading()
            await onUpdateHash(itemPeopleEdit, customer, type);
            hideLoading()
            close();
        }
    }
    const onRemove = () => {
        cameraAIStore.unknownPeoples = cameraAIStore.unknownPeoples.filter((item) => item.unknownId !== itemPeopleEdit.unknownId);
        close();
    }
    return <div>
        <span>{t("please_select_contact_or_customer_sync_data")}</span>
        <div className="mb-4">
            <SelectContactOrCustomerContainer
                item={customer as any}
                onSelect={(item, type) => {
                    setCustomer(item);
                    setType(type);
                }}
            >
                {customer ?
                    <div className="bg-gray-100 text-gray-900 p-2 space-y-1 rounded">
                        <div className="space-x-2 flex flex-row items-center">
                            <span className="w-[70px] text-right">{t("fullname")}:</span>
                            {customer?.name ?
                                <span>{customer?.name}</span>
                                :
                                <span>{customer?.firstname} {customer.middlename} {customer.lastname}</span>
                            }
                        </div>
                        <div className="space-x-2 flex flex-row items-center">
                            <span className="w-[70px] text-right">{t("phone")}:</span>
                            <span>{customer?.phone_number}</span>
                        </div>
                        <div className="space-x-2 flex flex-row items-center">
                            <span className="w-[70px] text-right">{t("email")}:</span>
                            <span>{customer?.email}</span>
                        </div>
                    </div>
                    :
                    <div className="flex flex-row w-[86px] h-10 border border-dashed rounded justify-center items-center space-x-2">
                        <IconBase icon="addcontact-outline" size={40} />
                        <span>{t("select")}</span>
                    </div>
                }
            </SelectContactOrCustomerContainer>
        </div>
        <div className="border-t h-[52px] flex flex-row items-center justify-end space-x-2 px-3">
            <ButtonBase label={t("skip")!} size="xs" template="ActionBgNone"
                onClick={close}
            />
            <ButtonBase label={t("delete")!} size="xs" template="ActionOrange"
                onClick={onRemove}
            />
            <ButtonBase label={t("apply")!} size="xs" template="ActionBlue"
                onClick={onSubmit}
            />
        </div>
    </div>
})