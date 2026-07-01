import { Dropdown } from "antd";
import classNames from "classnames";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

export const WarehouseHeader = observer(() => {
    const { cacheStore, sessionStore } = useCoreStores();
    const [isSelect, setSelect] = useState(false)

    useEffect(() => {
        if (!sessionStore.posAddress && cacheStore.listPOSAddress.length > 0) {
            sessionStore.posAddress = cacheStore.listPOSAddress[0];
        }
    }, [sessionStore.posAddress])

    let addressWarehouse = sessionStore.posAddress?.address
        + ", " + sessionStore.posAddress?.ward + ", "
        + sessionStore.posAddress?.district + ", "
        + sessionStore.posAddress?.province;
    const onSelect = (item) => {
        sessionStore.posAddress = item;
    }
    
    const renderWarehouse = () => {
        return <div className='bg-white shadow border-b max-h-[300px] w-[358px] overflow-y-auto mt-0 -ml-2 border'>
            {sessionStore.role_working?.pos?.map((item, index) =>
                <button
                    key={index}
                    onClick={() => {
                        onSelect(item)
                        setSelect(false)
                    }}
                    className='flex flex-row space-x-2 px-2 w-full hover:bg-gray-50 border-b py-3'>
                    {item.image_ids && item.image_ids?.length > 0 ?
                        <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                            <ImageView id={item.image_ids[0]} className="h-[34px] aspect-[16/9]" />
                        </div>
                        :
                        <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                            <IconBase size={'32px'} icon='storehouse-outline' color={Colors.gray[500]} />
                        </div>
                    }
                    <div className='flex flex-col items-start '>
                        <span
                            title={item.name}
                            className='line-clamp-1 text-llg text-left font-medium text-gray-900'>{item.name}</span>
                        <span className='text-lxs text-gray-500 text-start'>{item.address}</span>
                    </div>
                </button>
            )}
        </div>
    }

    return <div>
        {sessionStore.posAddress &&
            <Dropdown
                open={isSelect}
                destroyPopupOnHide
                trigger={['click']}
                dropdownRender={() => renderWarehouse()}
                onOpenChange={(value) => setSelect(value)}
            >
                <button className={classNames('flex flex-row space-x-2  items-center w-[295px]',)}>
                    {sessionStore.posAddress.image_ids && sessionStore.posAddress.image_ids?.length > 0 ?
                        <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                            <ImageView id={sessionStore.posAddress.image_ids[0]} className="h-[34px] aspect-[16/9]" />
                        </div>
                        :
                        <div className='h-[34px] aspect-[16/9] flex-none bg-white flex justify-center items-center'>
                            <IconBase size={'24px'} icon='storehouse-outline' color={Colors.gray[500]} />
                        </div>
                    }
                    <div className='flex flex-col items-start  overflow-hidden'>
                        <div className='flex flex-row '>
                            <span
                                title={sessionStore.posAddress?.name}
                                className='text-llg font-medium line-clamp-1 text-left'>{sessionStore.posAddress?.name}</span>
                            <IconBase icon='arrowdown' size={20} color={Colors.white} />
                        </div>
                        <span className='text-lxs text-gray-300 line-clamp-1 text-left'>
                            {addressWarehouse}
                        </span>
                    </div>
                </button>
            </Dropdown>
        }
    </div>

})