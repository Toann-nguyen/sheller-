import { Dropdown } from "antd";
import classNames from "classnames";
import { SouceType } from "core-model";
import { CreateSourceProvider } from "core-modules";
import { IResponseSource } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { ButtonBase, IconBase, InputEditing, Toast } from "web-components";
import { ModalCreateSource } from "../../containers/modal-create-source-v2/modal-create-source";
import "./styles/modal-add-source.css";
interface IProps {
    excludeIds?: string[];
    onSelect: (item: IResponseSource) => void;
}
export const AddSourceContact = ({ excludeIds, onSelect }: IProps) => {
    const [isOpen, setOpen] = useState(false)
    const [t, i18n, ready] = useTranslation('common');
    return <Dropdown
        open={isOpen}
        onOpenChange={(value) => setOpen(value)}
        dropdownRender={() => <ListSourceContact excludeIds={excludeIds} onSelect={onSelect} />}
        trigger={["click"]}>
        <button className={classNames('group-hover:visible invisible p-2 flex flex-row space-x-[2px] items-center  hover: bg-transparent',
            { "visible": isOpen }
        )}>
            <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
            <span className=' text-lsm font-normal text-blue-400'>{t('other')}</span>
        </button>
    </Dropdown>
}

const ListSourceContact = ({ excludeIds, onSelect }: IProps) => {
    const [t, i18n, ready] = useTranslation('common');
    const [keyword, setKeyword] = useState<string>();
    const [isOpen, setOpen] = useState(false);
    const { cacheStore } = useCoreStores()
    const sourceRef = useRef<any>(null)
    const onChangeKeyword = (value) => {
        setKeyword(value);
    }

    let sources = cacheStore.sources;
    if (excludeIds)
        sources = sources.filter(x => !excludeIds?.includes(x.code!))
    if (keyword) {
        sources = sources.filter(x => x.name?.toLocaleLowerCase().includes(keyword.toLocaleLowerCase().trim()))
    }
    return <div className="border bg-white shadow-lg w-80">
        <div>
            <input
                autoFocus
                placeholder={t('search') || ""}
                onChange={(e) => {
                    onChangeKeyword(e.target.value)
                }}
                className={`focus:outline-none focus:ring-2 
                    focus:ring-transparent text-black text-md
                    border-b-[1px] border-gray-100
                    h-6 w-full hover:none px-3 py-4`}
            />
        </div>
        <div className="flex flex-col h-[300px] overflow-y-auto">
            {sources.map((item, index) =>
                <button key={item.id}
                    onClick={() => onSelect(item)}
                    className="px-2 justify-start flex py-1 hover:bg-gray-100">
                    <span>{item.name}</span>
                </button>
            )}
            {sources.length === 0 &&
                <span className="p-3 text-xs">{t("data_not_found")}</span>
            }
            <hr />
        </div>
        <button onClick={() => {
            sourceRef.current?.open()
        }}
            className="p-3 w-full text-blue-400 space-x-2 items-center border-t border-gray-100">
            <IconBase icon="add-outline" color={"currentColor"} size={16} />
            <span className="">{t('add')}</span>
        </button>
        <ModalCreateSource
            ref={sourceRef}
            onReFreshSource={(Data) => {
                onSelect(Data)
                cacheStore.fetchInternalSource()
            }}
            object_type={SouceType.OBJECT_TYPE_LEAD} />
    </div>
}

interface IAddSourceProps {
    onClose: () => void;
}
const AddSource = observer(({ onClose }: IAddSourceProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'add_source' });
    const [provider, setProvider] = useState<CreateSourceProvider>(new CreateSourceProvider())

    const onSubmit = async () => {
        const res = await provider.onSubmit();
        if (!res) return;
        if (res?.Status) {
            onClose();
            setProvider(new CreateSourceProvider())
        } else {
            Toast(res?.Message || "", 'error')
        }
    }

    return <div className="w-full flex flex-col bg-white rounded-lg h-[350px] p-3">
        <div className="w-full flex justify-center mb-4">
            <span className="text-lg font-medium">{t("title")}</span>
        </div>
        <div className='w-full flex flex-col space-y-2 justify-start px-3'>
            <div className='w-full flex items-center space-x-2'>
                <div className='flex-none flex justify-end'>
                    <span className=' text-2lmd'>{t('name')}:</span>
                </div>
                <InputEditing
                    onBlur={() => { }}
                    autoFocus
                    value={provider.name}
                    onChange={(name) => provider.name = name}
                    placeholder={t('enter_name')!}
                />

            </div>
            {provider.errName && (
                <span className=' font-normal text-lsm text-red-300'>
                    {t(provider.errName)}
                </span>
            )}
            <div className='w-full flex items-center space-x-2'>
                <div className='flex-none flex justify-end'>
                    <span className=' text-2lmd font-normal'>{t('code')}:</span>
                </div>
                <InputEditing
                    onBlur={() => { }}
                    autoFocus
                    value={provider.code}
                    onChange={(name) => provider.code = name}
                    placeholder={t('enter_code')!}
                />

            </div>
            {provider.errCode && (
                <span className=' font-normal text-lsm text-red-300'>
                    {t(provider.errCode)}
                </span>
            )}
            <div className='w-full flex flex-col items-start space-y-1'>
                <div className='flex-none flex justify-end'>
                    <span className=' text-2lmd font-normal'>{t('description')}:</span>
                </div>
                <textarea className="w-full h-[100px] px-3 py-2 placeholder:text-gray-300 focus:outline-none border rounded"
                    style={{ resize: 'none' }}
                    value={provider.description}
                    onChange={(e) => { provider.description = e.target.value }}
                    placeholder={t('enter_description')!}
                />
            </div>
            <div className="flex flex-row justify-end items-center absolute bottom-0 right-0 p-3 space-x-4">
                <ButtonBase template="ActionBase" label={t("cancel") || ""} size="small"
                    onClick={onClose}
                />
                <ButtonBase
                    onClick={() => onSubmit()}
                    template="ActionBlue" label={t("save") || ""} iconLeft="save-outline" size="small" />
            </div>
        </div>
    </div>
})