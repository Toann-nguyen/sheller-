import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
interface IProps {
    context?: any;
}

const generateData = () => {
    let data: any[] = []
    let x = 20
    for (let x = 0; x < 20; x++) {
        data.push({
            label: "Hallo English",
            id: x,
        })
    }
    return data
}

export const HeaderNameContact = observer(({ context }: IProps) => {
    const [t] = useTranslation('products_in_warehouse', { keyPrefix: 'list' });
    const data = {
        tableheader: [
            { name: 'Hallo English', icon: 'facebook-outline' },
            { name: 'Hallo English', icon: 'zalo-outline' },
            { name: 'Hallo English', icon: 'zalo-outline' },
            { name: 'Hallo English', icon: 'zalo-outline' },
            { name: 'Hallo English', icon: 'zalo-outline' },
            { name: 'Hallo English', icon: 'zalo-outline' },
            { name: 'Hallo English', icon: 'facebook-outline' },
            { name: 'Hallo English', icon: 'zalo-outline' },
            { name: 'Hallo English', icon: 'zalo-outline' },
            { name: 'Hallo English', icon: 'facebook-outline' },
            { name: 'Hallo English', icon: 'zalo-outline' },
        ]
    }

    return (
        <div className=' flex flex-row'>
            {data.tableheader?.map((item, index) =>
                <div key={index} className=" space-x-2 w-[300px] h-[40px]  border-x flex justify-center items-center">
                    <IconBase icon={item.icon} color={Colors.blue[400]} size={20} />
                    <span className="text-border-x whitespace-nowrap ">{item.name} </span>
                </div>
            )}
        </div>
    );
});
