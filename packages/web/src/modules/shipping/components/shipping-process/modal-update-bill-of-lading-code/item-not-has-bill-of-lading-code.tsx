import { ManageUnitModel } from 'core-model';
import { observer } from 'mobx-react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { CheckBox, IconBase } from 'web-components';

interface IProps {
    item?: ManageUnitModel;
}

export const ItemNotHasBillOfLadingCode = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'shipping_process_and_quoting' });
    return (
        <div className='w-full'>
            <div className='flex flex-row w-full  px-3 py-2 bg-gray-50 space-x-3 items-center'>
                <CheckBox
                    className='w-8'
                    size='md'
                    primary
                />
                <div className='flex flex-col space-y-1 flex-1'>
                    <span className='text-lmd font-medium'>#202303020001</span>
                    <div className='flex flex-col'>
                        <div className='flex flex-row space-x-2 items-center'>
                            <IconBase icon='profile-outline' size={12} color={Colors.gray[500]} />
                            <span className='text-xs text-gray-500'>Lê Tuấn Khải - 0982558731</span>
                        </div>
                        <div className='flex flex-row space-x-2 items-center'>
                            <IconBase icon='location-outline' size={12} color={Colors.gray[500]} />
                            <span className='text-xs text-gray-500'>67A Trương Định, phường Trương Định, Hai Bà Trưng, Hà Nội</span>
                        </div>
                    </div>
                </div>
                <div className='flex-1 flex flex-row space-x-2 items-center'>
                    <span className='text-lmd font-medium'>Kho Trương Định</span>
                    <IconBase icon='infor-outline' size={16} color={Colors.blue[400]} />
                </div>
            </div>
            {[1, 2, 3].map((pack, index) =>
                <div key={index} className='flex flex-row w-full px-3 py-2 space-x-3 items-center border-b border-gray-100'>
                    <div className='flex flex-row space-x-2 flex-[2]' >
                        <Barcode value={"123123"} width={1} height={36} displayValue={false} margin={0} />
                        <div className='flex flex-col flex-1'>
                            <div className='flex flex-row space-x-1 items-center'>
                                <span className='text-lmd font-medium'>#202303020001</span>
                                <span className='text-white text-xs inline-block px-2 skew-x-[350deg] bg-blue-600'>COD</span>
                            </div>
                            <div className='flex flex-col'>
                                <div className='flex flex-row space-x-2 items-center'>
                                    <IconBase icon='product-outline' size={12} color={Colors.gray[500]} />
                                    <span className='text-xs text-gray-500'>Hộp, giấy catton, 800x800x400</span>
                                </div>
                                <div className='flex flex-row space-x-2 items-center'>
                                    <IconBase icon='scales-outline' size={12} color={Colors.gray[500]} />
                                    <span className='text-xs text-gray-500'>5.000 g</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='flex-1 flex flex-col'>
                        <div className='flex flex-row space-x-2 items-center'>
                            <img className='w-[96px] h-[28px]' src='/images/ghn-logo.png' />
                            <IconBase icon='integration-outline' size={15} color={Colors.green[600]} />
                        </div>
                        <span className='text-lmd'>SPXVN02883837211B</span>
                    </div>
                    <div className='flex-1 flex flex-col'>
                        <input
                            className='outline-none border-b border-gray-100 w-[80%]'
                            placeholder={t("transport_code") || ""}
                        />
                    </div>
                </div>
            )}
        </div>
    )
})