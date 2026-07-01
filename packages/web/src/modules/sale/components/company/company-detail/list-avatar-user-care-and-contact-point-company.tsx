import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { DropdownAvatarCompanies } from "../dropdown-avatar-companies";


const getRandomColor = (): string => {
    // Mảng các màu sắc
    const colors = ['#276EF1', '#574191', '#174291', 'FFC043', '#E11900', '#ED6E33', '#03703C', '#ffC043', '#FFC043', '#F44336', '#E91E63', '#9C27B0', '#673AB7', '#3F51B5', '#2196F3', '#03A9F4', '#00BCD4', '#009688', '#4CAF50', '#8BC34A', '#CDDC39', '#FFEB3B', '#FFC107', '#FF9800', '#FF5722', '#795548', '#9E9E9E', '#607D8B'];
    // Chọn một màu ngẫu nhiên từ mảng
    const randomIndex = Math.floor(Math.random() * colors.length);
    return colors[randomIndex];
};


export const ListAvatarUserCareAndContactPointCompany = ({ data }: { data: any }) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'detail' });

    return (
        <div className="flex flex-row items-center">
            <div className="flex flex-row space-x-1 rounded-l items-center bg-gray-50 border-r px-2 py-1.5">
                <div className="mr-2">
                    <IconBase icon="takecare-outline" size={20} />
                </div>
                {
                    data?.user_care?.length < 4
                        ?
                        data?.user_care?.map((item, index) => <DropdownAvatarCompanies color={getRandomColor()} data={item} title={t('user_care')} multi={false} />)
                        :
                        (
                            <>
                                {
                                    data?.user_care?.slice(0, 2).map((item, index) => <DropdownAvatarCompanies color={getRandomColor()} data={item} title={t('user_care')} multi={false} />)
                                }
                                <DropdownAvatarCompanies color={getRandomColor()} datas={data?.user_care?.slice(2)} title={t('user_care')} multi={true} />
                            </>
                        )
                }

                {/* {data?.user_care?.length > 0 ? data?.user_care?.map((item, index) => <DropdownAvatarCompanies color={getRandomColor()} dataUserCare={data?.user_care} title={t('user_care')} />) : ''} */}
            </div>
            <div className="flex flex-row space-x-1 rounded-r items-center px-2 py-1.5">
                {data?.contact_point?.length < 6
                    ?
                    data?.contact_point?.map((item, index) => <DropdownAvatarCompanies color={getRandomColor()} data={item} title={t('contact_point')} multi={false} />)
                    :
                    (
                        <>
                            {
                                data?.contact_point?.slice(0, 4).map((item, index) => <DropdownAvatarCompanies color={getRandomColor()} data={item} title={t('contact_point')} multi={false} />)
                            }
                            <DropdownAvatarCompanies color={getRandomColor()} datas={data?.contact_point?.slice(4)} title={t('contact_point')} multi={true} />
                        </>
                    )}

            </div>
        </div>
    )
}