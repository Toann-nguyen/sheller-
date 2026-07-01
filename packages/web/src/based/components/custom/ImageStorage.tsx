import { Spin } from "antd";
import classNames from "classnames";
import { useEffect, useState } from "react";

interface IProps {
    file?: File;
    src?: string;
    className?: string;
    default?: string;
    style?: any;
}

export const ImageStorage = (props: IProps) => {

    let idRandom = Math.random();
    const [src, setSrc] = useState<string>()
    const [isLoading, setLoading] = useState<boolean>(false)
    useEffect(() => {
        return () => {
            setSrc(undefined)
            setLoading(false)
        }
    }, [])

    useEffect(() => {
        setSrc(props.src)
    }, [props.src])

    useEffect(() => {
        if (props?.file) {
            setLoading(true)
            var preview: any = document.getElementById('imagePreview_temp' + idRandom);
            var reader = new FileReader();
            reader.onloadend = function () {
                preview.src = reader.result;
                setLoading(false)
            }
            if (props?.file) {
                reader.readAsDataURL(props.file);
            } else {
                preview.src = "";
            }
            return () => {
                reader.onloadend = () => { };
            }
        }
        return () => { }
    }, [props?.file])

    useEffect(() => {
        if (!props.src && props.file) {
            setLoading(true)
        }
        if (!props.src && !props.file) setSrc(props.default || "/images/app/logo.png")
        return () => {
            setLoading(false)
        }
    }, [props.src])
    return <>
        <Spin spinning={isLoading} wrapperClassName={classNames(props.className, { "bg-white": isLoading })}>
            <img
                id={"imagePreview_temp" + idRandom}
                draggable={false}
                className={"object-cover " + props.className}
                src={src}
                loading="lazy"
                style={props.style}
            />
        </Spin>
    </>


}