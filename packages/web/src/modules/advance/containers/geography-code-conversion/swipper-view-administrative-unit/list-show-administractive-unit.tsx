
import { GeographyConvertObject } from "core-server";
import { observer, useLocalObservable } from 'mobx-react';
import { SwiperStyleWapper } from 'web-components';
import { ItemAdministative } from './item-administrative';
interface IProps {

}
export const ListShowAdministativeUnits = observer((props: IProps) => {
    let dataMenuStore = useLocalObservable(() => ({
        data: [
            {
                ... new GeographyConvertObject(),
                type: "nation"
            },
            {
                ... new GeographyConvertObject(),
                type: "emty"
            }
        ] as GeographyConvertObject[],
        setData(data: GeographyConvertObject[]) {
            this.data = data
        }
    }))

    return (
        <div className='h-full flex-col flex'>
            <SwiperStyleWapper
                swiperClassName={"w-full h-full"}
                className='w-full h-full'
                slidesPerView={2}
                navigation={true}
                allowSlideNext
                navigateButtonPosition="quaterTop"
                data={dataMenuStore.data}
                renderItem={(item, index) => (
                    <ItemAdministative
                        key={index}
                        dataMenuStore={dataMenuStore}
                        itemMenu={item}
                    />
                )}
            />
        </div>
    )
})
