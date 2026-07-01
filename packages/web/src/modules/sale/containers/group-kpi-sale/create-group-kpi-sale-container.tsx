import { Dropdown } from "antd";
import { GroupKPISalesContextType, useCreateGroupKPISaleContext } from "core-modules";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, Toast } from "web-components";
interface IProps {
    context?: any;
}
export const CreateGroupKPISaleContainer = observer(({ context }: IProps) => {
    const { listKPI, data, onCreate, onClear } = useCreateGroupKPISaleContext();
    const { setCreate, itemUpdate, } = useContext(context) as GroupKPISalesContextType;
    const [t] = useTranslation("kpi", { keyPrefix: "group_sale" });

    const onSubmit = async () => {
        showLoading();
        let res = await onCreate();
        hideLoading();
        if (res.status) {
            setCreate(false);
        } else {
            Toast(res.message || '', "error");
        }
    }

    const onCancel = () => {
        onClear()
        setCreate(false);
    }

    return <div className="p-3 space-y-2">
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t('group_name')}:</span>
            <input className="focus:outline-none w-[300px] border-b hover:outline-none text-left" placeholder={t("enter_name")!}
                onChange={(e) => { data.name = e.target.value }}
                value={data.name}
            />
        </div>
        {!itemUpdate &&
            <div className="flex flex-row space-x-2 items-center">
                <span className="w-[70px] text-right">{t('kpi_group')}:</span>
                <Dropdown
                    trigger={['click']}
                    menu={{
                        items: listKPI?.map(x => {
                            return { label: x.name!, key: x.id! }
                        }),
                        onClick: (e) => {
                            data!.kpi_sale_id = e.key;
                        }
                    }}
                >
                    <button className="flex flex-row border-b w-[300px] items-center justify-between">
                        {data.kpi_sale_id ?
                            <span className="w-full text-left">
                                {listKPI?.find(x => String(x.id) === String(data.kpi_sale_id))?.name}
                            </span>
                            :
                            <span className="text-left w-full text-gray-400">{t("select_kpi_group")}</span>
                        }
                        <IconBase icon="arrowdown" className="text-gray-500" size={16} />
                    </button>
                </Dropdown>
            </div>
        }
        <div className="flex flex-col">
            <span className="w-[70px] text-right">{t('description')}:</span>
            <textarea className="focus:outline-none ml-7 min-h-[100px] border p-2 rounded hover:outline-none text-left"
                placeholder={t("enter_description")!}
                onChange={(e) => { data.description = e.target.value }}
                value={data.description}
            />
        </div>
        <div className="flex flex-row items-center border-y justify-end h-12 flex-none space-x-2">
            <ButtonBase label={t("cancel")!}
                template="ActionBgNone"
                onClick={onCancel}
                size="xs"
            />
            <ButtonBase iconLeft="add-outline" label={itemUpdate?.id ? t("update")! : t("add_group")!}
                onClick={onSubmit}
                template="ActionBlueOutline"
                size="xs"
            />
        </div>
    </div>
});