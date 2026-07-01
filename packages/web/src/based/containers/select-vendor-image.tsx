import classNames from "classnames";
import { VendorModel } from "core-model";
import { ListVendorProvider } from "core-modules";
import { debounce } from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useReducer, useState } from "react";
import { ImageView } from "web-components";
interface IProps {
    onSelect?: (item: VendorModel) => void;
    isFirstSearch?: boolean;
    onBlur?: () => void;
    excludeIds?: number[];
    item?: VendorModel;

}
export const SelectVendorImage = observer(({ onSelect, isFirstSearch, onBlur, item }: IProps) => {
    const [isActiveDropdonw, setActiveDropdonw] = useState(false);
    const [keyword, setKeyword] = useState("");
    const [isActiveSearch, setActiveSearch] = useState(false)
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const [selectedImage, setSelectedImage] = useState<any>();
    let provider = useMemo(() => {
        let p = new ListVendorProvider()
        return p;
    }, [])

    useEffect(() => {
        if (isActiveDropdonw) {
            provider.setFilter(
                {
                    pageSize: 100
                })
            provider.refreshData()
        }
    }, [isActiveDropdonw])

    useEffect(() => {
        provider.setFilter(
            {
                pageSize: 100,
                query: keyword ? keyword : "",
            })
        provider.refreshData()
    }, [keyword])

    useEffect(() => {
        if (provider.isFetchData) {
            setTimeout(() => {
                forceUpdate();
            }, 2000)
        }
    }, [provider.isFetchData])

    useEffect(() => {
        if (isFirstSearch)
            setActiveSearch(isFirstSearch);
    }, [isFirstSearch])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onBlurChange = () => {
        setTimeout(() => {
            setActiveSearch(false)
            onBlur && onBlur()
        }, 300)
    }

    const onSelectItem = (item) => {
        onSelect && onSelect(item)
        setActiveDropdonw(false)
    }

    const handleImageClick = (item) => {
        setSelectedImage(item);
        setActiveDropdonw(false);
    }

    return (
        <div className="relative w-full flex space-x-3">
            {provider.data.map(item => <div>
                <button onClick={() => handleImageClick(item)}>
                    {item?.image_ids && item?.image_ids.length > 0 ?
                        <ImageView id={item.image_ids[0]} className={classNames("w-[92px] h-[53px] border ", { " border-blue-600 ": selectedImage == item })} /> :
                        <img className={classNames("w-[92px] h-[53px] border object-cover", { " border-blue-600 ": selectedImage == item })}
                            src="/images/logo2.png"
                        />
                    }
                </button>
            </div>)}
        </div >
    );
})



