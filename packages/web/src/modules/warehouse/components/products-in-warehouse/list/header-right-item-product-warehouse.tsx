import classNames from 'classnames';
import { useCoreStores } from 'core-store';
interface IProps {
    context: any;
}
export const HeaderRightItemProductInWarehouse = ({ context }: IProps) => {
    const { cacheStore } = useCoreStores();
    return (
        <div className='flex flex-row sticky top-0 bg-white'>
            {cacheStore.warehouses.map((item, index) =>
                <div key={index} className={classNames("h-[64px] flex-none  flex flex-col justify-center items-center border-b border-r", { "w-[500px]": cacheStore.warehouses.length === 1 }, { "w-[162px]": cacheStore.warehouses.length > 1 })}>
                    <span className='text-lmd text-center font-medium'>{item.name}</span>
                </div>
            )}
        </div>
    );
};
