import { LeadLevelSetModel } from "core-model";
import { ContactLevelStatusContextType } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { CheckBox, IconBase } from "web-components";

interface IProps {
    item: LeadLevelSetModel
    context: any
}

export const ItemTracker = observer(({ context, item }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh } = useContext(context) as ContactLevelStatusContextType
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [open, setOpen] = useState(false);

    return (
        <div className="flex flex-row px-3 py-2 justify-between w-full">
            <div className="flex flex-col space-y-1">
                <span className="text-lmd font-medium">{item.name}</span>
                <div className="flex flex-row space-x-10">
                    <div className="flex flex-row space-x-1 items-center">
                        <IconBase
                            icon="clock-outline"
                            size={14}
                        />
                        <span className="text-lxs">{t("created_at1")}: {moment(item?.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                    <div className="flex flex-row space-x-1 items-center">
                        <IconBase
                            icon="profile-outline"
                            size={14}
                        />
                        <span className="text-lxs">{t("created_by")}: {moment(item?.created_at).format('DD/MM/YYYY')}</span>
                    </div>
                </div>
            </div>

            <div>
                <CheckBox
                    primary
                    checked={!!dataSelect.find(x => x.id === item.id)}
                    onChange={() => {
                        if (dataSelect.find(x => x.id === item.id))
                            setDataSelect(dataSelect.filter(x => x.id !== item.id))
                        else
                            setDataSelect([...dataSelect, item])
                    }}
                />
            </div>
        </div>
    )
})