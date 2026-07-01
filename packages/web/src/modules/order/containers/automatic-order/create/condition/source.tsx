import { AutomaticOrderContext, AutomaticOrderContextType, CreateContactProvider, useCreateAutomaticOrderContext } from "core-modules";
import { IResponseSource } from "core-server";
import { observer } from "mobx-react";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { AddSourceContact } from "src/modules/sale/components/import-contact/add-source-contact";
import { ItemSource } from "src/modules/sale/components/import-contact/item-source";
import { Colors } from "web-assets";
import { BaseSelectChipV3, CheckBox, IconBase, ItemChip3 } from "web-components";
import { dataChannel } from "../data-info";
interface IProps {
    removeCondition: (id: number) => void
}

export const Sources = observer(({ removeCondition }: IProps) => {
    const [t, i18n, ready] = useTranslation('automatic-process-order')
    const [sourceView, setSourceView] = useState<IResponseSource[]>([]);
    const [provider, setProvider] = useState<CreateContactProvider>(new CreateContactProvider())
    const { data, onSubmit, onUpdate, onClear, initDataUpdate } = useCreateAutomaticOrderContext()
    const { onRefresh, filter } = useContext(AutomaticOrderContext) as AutomaticOrderContextType;
    const onChangeSourceChannel = (item) => {
        if (data.source.channel.find(x => x === item.id)) {
            data.source.channel = data.source.channel.filter(x => x != item.id)
        }
        else {
            data.source.channel = [...data.source.channel, item.id]
        }
        onRefresh()
    }
    return <div className="w-full">
        <div className="flex space-x-1 pb-3">
            <span className="font-medium">{t("channel/sale")}   </span>
            <button onClick={(() => removeCondition(1))}> <IconBase color={Colors.gray[400]} icon="delete-outline" size={"16px"} /></button>
        </div>
        <div className="flex flex-col space-y-2">
            <div className="flex space-x-1 items-center">
                <button><CheckBox size="xs" /> </button>
                <BaseSelectChipV3
                    title={t("channel")}
                    data={dataChannel}
                    renderItem={(item, index) =>
                        <ItemChip3 key={index}
                            showIcon={false}
                            checked={!!data.source.channel.find(x => x === item.id)}
                            label={t(item.title)}
                            onChange={() => {
                                onChangeSourceChannel(item);
                            }}
                        />
                    }
                />
            </div>
            <div className="flex space-x-1 group">
                <span><CheckBox size="xs" /> </span>
                <span className="w-[90px]">{t("sale")}:</span>
                <div className='w-full'>
                    <div className='flex flex-row gap-2 items-center w-2/3 flex-wrap'>
                        {sourceView.map((item, index) =>
                            <ItemSource label={item.name || ""}
                                key={index}
                                checked={provider.source?.includes(item.code!)}
                                onChange={() => {
                                    if (!provider.source?.includes(item.code!))
                                        provider.source = [...provider.source || [], item.code!]
                                    else {
                                        provider.source = provider.source?.filter(x => x != item.code);
                                    }
                                }}
                            />
                        )}

                    </div>
                    <AddSourceContact excludeIds={sourceView.map(x => x.code!)}
                        onSelect={(item) => {
                            setSourceView([...sourceView, item]);
                            provider.source = [...provider.source || [], item.code!];
                        }} />
                </div>
            </div>
        </div>

    </div>

})