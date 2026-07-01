import { Dropdown, Modal } from "antd"
import { CompanyModel, ContactJobModel, ContactModel, CustomerModel } from "core-model"
import { BankAccountModel } from "core/src/models/bank-account-model"
import { observer } from "mobx-react"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { CheckMark, IconBase } from "web-components"
import { ModalPagingData } from "web-container"
const { confirm } = Modal

interface Iprops {
    item?: CompanyModel
    defaultJob?: ContactJobModel
    defaultAccount?: BankAccountModel
    parent?: ContactModel | CustomerModel
    onSelectItem?: (item: ContactJobModel) => void
}

export const EnterpriseDetail = observer(({ item, parent, defaultJob, defaultAccount, onSelectItem }: Iprops) => {
    const [t, i18n, ready] = useTranslation('contracts')
    const [actionType, setActionType] = useState<number>()
    const modalPagingRef = useRef<any>()
    const navigate = useNavigate()

    let dataMenu = [
        {
            key: 1,
            label: t('update'),
            style: { borderRadius: 0 },
            disabled: false,
            onClick: () => {
                setActionType(1);
            }
        },
        {
            key: 2,
            label: t('delete'),
            style: { borderRadius: 0 },
            disabled: false,
            onClick: () => {
                setActionType(1);
            }
        },
    ]

    const onConfirmRedireactToDetail = () => {
        confirm({
            title: t('warning'),
            content: t('confirm_redirect_to_detail'),
            onOk() {
                // /sale/company/17
                // onDeleteItem && onDeleteItem(item)
                navigate(`/sale/company/${item?.id}`)
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onConfirmSelectItem = (item) => {
        onSelectItem && onSelectItem(item)
        modalPagingRef.current?.close()
    }

    return (
        <div className="flex flex-row space-x-3 text-lmd bg-gray-50 p-3 items-start">
            <div className="flex flex-col space-y-1.5 flex-1">
                <span className="font-medium">{item?.name} {item?.tax_code ? ` - MST: ${item.tax_code}` : ""}</span>
                <div className="flex flex-rows space-x-2 items-center">
                    <IconBase icon="location-outline" size={16} />
                    <span>{item?.address} {item?.ward} {item?.district} {item?.province}</span>
                </div>
                <div className="flex flex-row gap-10 items-center">
                    <div className="flex flex-rows space-x-2 items-center">
                        <IconBase icon="call-outline" size={16} />
                        <span>{item?.phone_number}</span>
                    </div>
                    <div className="flex flex-rows space-x-2 items-center">
                        <IconBase icon="mail-outline" size={16} />
                        <span>{item?.email}</span>
                    </div>
                </div>
                <div className="flex flex-row gap-10 items-center">
                    <div className="flex flex-rows space-x-2 items-center">
                        <IconBase icon="profile-outline" size={16} />
                        <span>{t("represented")}: </span>
                        <span>{item?.representative}</span>
                    </div>
                    <div className="flex flex-rows space-x-2 items-center">
                        <IconBase icon="vali-outline" size={16} />
                        <span>{t("occupation")}</span>
                        <span>{item?.position}</span>
                    </div>
                </div>
                <div className="flex flex-rows space-x-2 items-center">
                    <IconBase icon="card-outline" size={16} />
                    <span>{t("bank_number")}</span>
                    <span>{defaultAccount?.account_number}</span>
                </div>
                <div className="flex flex-rows space-x-2 items-center">
                    <IconBase icon="bank-outline" size={16} />
                    <span>{t("bank_site")}</span>
                    <span>{defaultAccount?.bank_name}</span>
                </div>
                <div className="flex flex-rows space-x-2 items-center">
                    <button
                        onClick={() => { onConfirmRedireactToDetail() }}
                        className="text-lmd text-blue-400 underline"
                    >
                        {t("update_company_infor")}
                    </button>
                </div>
            </div>
            <Dropdown
                menu={{
                    // items: dataMenu,
                    items: [],
                    style: { paddingInline: 0, }
                }}
                overlayStyle={{ paddingInline: 0 }}
                trigger={['click']}
            >
                <div className="flex flex-row items-center space-x-1 cursor-pointer">
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            modalPagingRef.current?.open()
                        }}
                        className="text-lmd text-blue-400">{t("retry")}</button>
                </div>
            </Dropdown>
            <ModalPagingData
                ref={modalPagingRef}
                data={parent?.jobs || []}
                onConfirm={(item) => {
                    onConfirmSelectItem(item)
                }}
                id={defaultJob?.id}
                itemRow={(item, index, dataSelect) =>
                    <ItemJobRow item={item} key={index} dataSelect={dataSelect} />
                }
                headerLabel={t("retry")}
                toolbarLabel={t("enterprise")}
            />
        </div>
    )
})


const ItemJobRow = ({ item, dataSelect }) => {
    return (
        <div className="flex fex-row justify-between border-b border-gray-100 w-full p-2">
            <div className="flex flex-col space-y-1.5">
                <span className="text-llg font-medium">{item.company_name}</span>
                <div className="flex flex-row space-x-2">
                    <IconBase icon="location-outline" size="14px" />
                    <span className="text-lmd font-normal">{item?.address} {item?.ward} {item?.district} {item?.province}</span>
                </div>
            </div>
            <CheckMark
                primary
                checked={dataSelect?.id == item.id}
                onChange={() => {
                    dataSelect = item
                }}
            />
        </div>
    )
}
