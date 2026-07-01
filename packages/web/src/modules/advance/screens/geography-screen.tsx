
import classNames from "classnames";
import { GeographyContextProvider } from "core-modules";
import { CategoryInfo } from "core-server";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonBase, CollapseExtend, IconBase } from "web-components";
import { CreateGeographyScreen } from "../containers/create-geography/create-geography-screen";
import { ListShowAdministativeUnits } from "../containers/geography/swipper-view-administrative-unit/list-show-administractive-unit";

export const GeographyScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('geography');
    const [isCreate, setCreate] = useState<boolean>(false)
    const [idRefresh, setIdRefresh] = useState<number>()
    const [itemUpdate, setItemUpdate] = useState<CategoryInfo>()
    const [dataMenuUpdate, setDataMenuUpdate] = useState<any[]>()

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto">
            {!isCreate && <div className='w-full h-[48px] flex justify-between items-center px-3 py-2 border-b flex-none border-gray-100'>
                <span className='text-llg text-black font-medium'>{t('geography')}</span>
                <ButtonBase
                    iconLeft='add-outline'
                    label={t('add_new') || ''}
                    size='xs'
                    onClick={() => setCreate(true)}
                    template="ActionBlueOutline"
                />
            </div>}

            <GeographyContextProvider>
                <CollapseExtend isOpen={!!isCreate}>
                    <CreateGeographyScreen
                        setCreate={setCreate}
                        isCreate={isCreate}
                    />
                </CollapseExtend>
            </GeographyContextProvider>

            <div className='min-w-[440px] h-[48px] w-full flex-none flex flex-row space-x-1 justify-between border-b border-gray-100'>
                <div className={'border border-gray-100 px-3 w-1/2 my-[6px] ml-3 h-9 flex items-center rounded '}>
                    <IconBase icon='search-outline' size={'16px'} />
                    <input
                        className='w-full text-md ml-2 bg-transparent outline-none border-0'
                        placeholder={t('search') || ''}
                        onChange={debounce((value) => {
                        }, 1000)}
                    />
                </div>
            </div>

            <div className={classNames("w-full h-[calc(100%-96px)] flex flex-col",
            )}>
                <ListShowAdministativeUnits />
            </div>
        </div >
    );
})
