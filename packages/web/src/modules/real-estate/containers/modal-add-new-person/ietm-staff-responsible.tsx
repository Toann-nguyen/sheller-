import { getColorFromId } from 'core-common';
import { IStaffModel } from 'core-model';
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { CheckBox, IconBase, ImageView } from 'web-components';

interface IProps {
    item: IStaffModel;
    context?: any;
    dataLocal: any
}

export const ItemStaffResponsible = observer(({ item, context, dataLocal }: IProps) => {
    const [t, i18n, ready] = useTranslation('staff', { keyPrefix: 'list_staff' });

    return (
        <div className='w-full border-b border-gray-100 flex flex-row justify-between'>
            <div className='flex flex-row space-x-2 py-3 pl-3'>
                {item?.avatar_image_id ?
                    <ImageView id={item.avatar_image_id} className="h-10 w-10  flex-none object-cover rounded-full" />
                    :
                    <div style={{ backgroundColor: getColorFromId(Number(item.id)) }} className="h-10 w-10 flex-none flex items-center justify-center rounded-full text-[24px] leading-[32px] font-medium text-white">
                        {item.fullname?.charAt(0).toUpperCase()}
                    </div>
                }
                <div className='w-full space-y-1 text-lmd'>
                    <div className='w-full flex flex-row space-x-1 items-center'>
                        <span className='font-medium'>{item.fullname}</span>
                    </div>
                    <div className='w-full flex flex-row space-x-4 items-center'>
                        <div className='flex flex-row gap-1'>
                            {item.phone_number &&
                                <IconBase icon='call-outline' size={16} color={Colors.gray[500]} />
                            }
                            {item.phone_number &&
                                <span className='text-gray-500'>{item.phone_number}</span>
                            }
                        </div>
                        <div className='flex flex-row gap-1'>
                            {item.roles &&
                                <IconBase icon='vali-outline' size={16} color={Colors.gray[500]} />
                            }
                            {item.roles &&
                                <span className='text-gray-500'>{item.roles[0]?.name}</span>
                            }
                        </div>
                    </div>
                </div>
            </div>
            <div className='px-4 flex items-center'>
                <CheckBox
                    size='xs'
                    primary
                    checked={!!dataLocal.user?.find((el) => el.id == item?.id)}
                    onChange={() => {
                      if (!dataLocal.user?.find((el) => el.id == item?.id)) {
                          dataLocal.addUser(item)
                      } else {
                        dataLocal.removeId(item.id!);
                      }
                    }}
                />
            </div>
        </div>
    );
});
