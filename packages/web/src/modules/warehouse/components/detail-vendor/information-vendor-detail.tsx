import { useVendorDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

export const InformationVendorDetail = observer(() => {
    const [t, i18n, ready] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { data } = useVendorDetailContext();
    return (
        <div className='flex flex-col w-full relative space-y-2 px-3 pt-3'>

            <div className='flex flex-row space-x-[14px] py-3'>
                <ImageView id={data?.image_ids?.[0]} className='w-[172px] h-[88px] object-cover border border-gray-100 rounded-sm' />
                <div className='flex flex-col space-y-1.5'>
                    <span className='text-llg font-medium'>{data?.name}</span>
                    <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                        <IconBase icon='location-outline' size={13} color={"currentColor"} />
                        <span>{`${data?.address}, ${data?.ward}, ${data?.district}, ${data?.province}`}</span>
                    </div>
                    <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                        <IconBase icon='call-outline' size={13} color={"currentColor"} />
                        <span>{data?.phone_number}</span>
                    </div>
                    <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                        <IconBase icon='mail-outline' size={13} color={"currentColor"} />
                        <span>{data?.email}</span>
                    </div>
                    <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                        <IconBase icon='website-outline' size={13} color={"currentColor"} />
                        <span>{data?.url}</span>
                    </div>
                    <div className='flex flex-row items-center space-x-8'>
                        <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                            <IconBase icon='profile-outline' size={13} color={"currentColor"} />
                            <span>{data?.representative}</span>
                        </div>
                        <div className='flex flex-row space-x-1 items-center text-gray-700 text-lmd'>
                            <IconBase icon='vali-outline' size={13} color={"currentColor"} />
                            <span>{data?.position}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className='absolute right-3 bottom-0'>
                <div className="flex">
                    <div className="flex flex-row space-x-1 rounded-l items-center bg-gray-50 border-r px-2 py-1.5">
                        <div className="mr-2">
                            <IconBase icon="takecare-outline" size={20} />
                        </div>
                        <div className="flex-none rounded-full flex items-center justify-center text-white ">
                            <span className={`h-[24px] w-[24px] bg-red-400 cursor-pointer rounded-full flex items-center justify-center text-lmd `}>
                                T
                            </span>
                        </div>
                        <div className="flex-none rounded-full flex items-center justify-center text-white ">
                            <span className={`h-[24px] w-[24px] bg-red-400 cursor-pointer rounded-full flex items-center justify-center text-lmd `}>
                                T
                            </span>
                        </div>
                        <div className="flex-none rounded-full flex items-center justify-center text-white ">
                            <span className={`h-[24px] w-[24px] bg-red-400 cursor-pointer rounded-full flex items-center justify-center text-lmd `}>
                                T
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-row space-x-1 items-center  px-2 py-1.5">
                        <div className="flex-none rounded-full flex items-center justify-center text-white ">
                            <span className={`h-[24px] w-[24px] bg-red-400 cursor-pointer rounded-full flex items-center justify-center text-lmd `}>
                                T
                            </span>
                        </div>
                        <div className="flex-none rounded-full flex items-center justify-center text-white ">
                            <span className={`h-[24px] w-[24px] bg-red-400 cursor-pointer rounded-full flex items-center justify-center text-lmd `}>
                                T
                            </span>
                        </div>
                        <div className="flex-none rounded-full flex items-center justify-center text-white ">
                            <span className={`h-[24px] w-[24px] bg-red-400 cursor-pointer rounded-full flex items-center justify-center text-lmd `}>
                                T
                            </span>
                        </div>
                        <div className="flex-none rounded-full flex items-center justify-center text-white ">
                            <span className={`h-[24px] w-[24px] bg-red-400 cursor-pointer rounded-full flex items-center justify-center text-lmd `}>
                                T
                            </span>
                        </div>
                        <div className="flex-none rounded-full flex items-center justify-center text-white ">
                            <span className={`h-[24px] w-[24px] bg-red-400 cursor-pointer rounded-full flex items-center justify-center text-lmd `}>
                                T
                            </span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
})