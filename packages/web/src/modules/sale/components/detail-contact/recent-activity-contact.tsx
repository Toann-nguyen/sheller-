import { useTranslation } from "react-i18next";
import { ButtonAdd, IconBase } from "web-components";

export const RecentActivityContact = () => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });

    return (
        <div className="w-full">
            <div className="w-full h-[32px] flex flex-none items-center px-3 bg-gray-100 border-l-2 border-blue-600">
                <div className="w-1/2 mr-3">
                    <span className="text-llg font-medium text-black ">{t('recent_acctivity')} </span>
                    <span className="font-normal">({t('last_update')} 11:30 09/03/2023)</span>
                </div>
                <div className="w-1/2 grid justify-end text-right">
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                label: t('thirty_days_ago'),
                                onClick: () => { }
                            },
                        ]}
                        iconLeft={"detail-3"}
                        label={t('thirty_days_ago')!}
                        template='ActionBgNone'
                        onClick={() => { }}
                    />
                </div>
            </div>

            <div className="w-full max-h-[186px] pb-2 overflow-y-auto">
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
                <div className="w-full px-3 pt-2">
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <IconBase icon='clock-outline' size={16} />
                        <span className='font-normal text-black'>08/03/2023</span>
                    </div>
                    <div className="w-full">
                        <span className="font-normal text-gray-500">Buổi học lúc </span>
                        <span className="font-medium">22:00 08/03/2023 </span>
                        <span className="font-normal text-gray-500">lớp </span>
                        <span className="font-medium">Nguyễn Thanh Phương MBE03456A-001: </span>
                        <span className="font-normal text-gray-500">tham gia </span>
                        <span className="font-medium">31 phút 09 giây </span>
                        <span className="font-normal text-gray-500">lúc 22:55:12 với giáo viên </span>
                        <span className="font-medium">Marie Grace Cabusas </span>
                    </div>
                </div>
            </div>
        </div>
    );
}