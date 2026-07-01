import { GeographyCodeOcnvertionContextProvider, useGeographyCodeOcnvertionContext } from "core-modules";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ButtonBase, CollapseExtend, IconBase } from "web-components";
import { CreateGeographicConvert } from "../containers/geography-code-conversion/create-new-geographic-conversion/create-geographic-convert";
import { ListScrollShippingPartner } from "../containers/geography-code-conversion/list-scroll-horizon-shipping-partner";
import { ListShowAdministativeUnits } from "../containers/geography-code-conversion/swipper-view-administrative-unit/list-show-administractive-unit";

interface Iprosp {

}

export const GeoGraphyCodeConversion = observer(({ }: Iprosp) => {
    return (
        <GeographyCodeOcnvertionContextProvider >
            <ConversionCodeScreen />
        </GeographyCodeOcnvertionContextProvider>
    )
})

const ConversionCodeScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const { isCreate, setCreate } = useGeographyCodeOcnvertionContext()

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto relative">
            <div className="w-full h-full flex flex-col absolute top-0">
                {!isCreate && <div className='w-full h-[48px] flex justify-between items-center px-3 py-2 border-b flex-none border-gray-100'>
                    <span className='text-llg text-black font-medium'>{t('geography_code_conversion')}</span>
                    <ButtonBase
                        iconLeft='add-outline'
                        label={t('add_new') || ''}
                        size='xs'
                        onClick={() => setCreate(true)}
                        template="ActionBlueOutline"
                    />
                </div>}

                <CollapseExtend isOpen={!!isCreate}>
                    <CreateGeographicConvert
                        isCreate={isCreate}
                        setCreate={setCreate}
                    />
                </CollapseExtend>

                <div className='w-full h-[48px] flex-none flex flex-row space-x-1 justify-between border-b border-gray-100'>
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

                <div className='flex flex-col flex-1 overflow-y-auto'>
                    <div className='flex flex-row flex-1'>
                        <div className='flex flex-col w-2/5'>
                            <ListShowAdministativeUnits />
                        </div>
                        <div className='flex flex-col overflow-x-auto w-3/5'>
                            <ListScrollShippingPartner />
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
})
