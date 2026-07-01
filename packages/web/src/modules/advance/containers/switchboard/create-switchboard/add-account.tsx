import { useCreateSwitchboardContext } from "core-modules"
import { IAccountInSwitchboard } from "core-server"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ItemFieldAccount } from "./item-field-account"

export const AddAccountContainer = observer(() => {
    const [t,] = useTranslation("switchboard")
    const { data } = useCreateSwitchboardContext();

    const addAccountItem = () => {
        let newItem = new IAccountInSwitchboard();
        data!.accounts = [...data?.accounts!, newItem]
    }

    return <div className="mt-2.5 w-full">
        <div className="w-full flex">
            <div className="w-1/4 px-3 py-1 border ">  {t("user_name")}   </div>
            <div className="w-1/4 px-3 py-1 border-y  flex justify-between items-center">
                <span>{t("password")} </span>
                <IconBase icon="eye-outline" size={"16px"} />
            </div>
            <div className="w-1/6 px-3 py-1 border ">  {t("branch_number")}   </div>
            <div className="w-1/6 px-3 py-1 border-y  flex justify-center ">  {t("status")}   </div>
            <div className="w-1/4 px-3 py-1 border ">  {t("grant")}   </div>
        </div>
        <div>
            <div key={Math.random()} className='flex flex-col space-y-[5px] items-start'>
                <div className="w-full flex flex-col items-start">
                    <div className="w-full flex flex-row space-x-[6px] items-start">
                        <div className=" w-full flex flex-wrap">
                            {data.accounts?.map((item, i) =>
                                <ItemFieldAccount key={i} item={item} index={i} itParent={item}
                                    hideRemove={data.accounts!.length - 1 === i}
                                    onRemove={() => { data.accounts = data.accounts?.filter(x => x !== item) }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
            {(!data?.accounts || data?.accounts.length === 0) &&
                <div className="flex flex-col px-3 py-3 space-y-3">
                    <div className="flex flex-row items-center space-x-[6px]">
                        <button className="flex flex-row items-center px-3 py-2 border border-dashed border-gray-200"
                            onClick={() => {
                                addAccountItem()
                            }}
                        >
                            <IconBase icon="add-outline" size={16} color={Colors.blue[600]} />
                            <span className="font-medium text-lmd text-blue-600">{t('add_account')}</span>
                        </button>
                    </div>
                </div>
            }
        </div>
    </div>
})