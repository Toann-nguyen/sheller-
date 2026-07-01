import { useEffect, useState } from "react";
import { baseURLImage } from "src/server-api/gateway.server";

interface IProps {
    file?: File;
    src?: string;
    className?: string;
    default?: string;
    style?: any;
    id?: string | number;
}

export const ImageView = (props: IProps) => {
    let idRandom = Math.random();
    const [src, setSrc] = useState<string>()

    useEffect(() => {
        if (props.id) {
            // console.log("baseUrl",baseUrl)
            let url = baseURLImage + "/api/v1/resources/view/" + props.id //+ `&v=${Date.now()}`
            console.log("url", url)
            setSrc(url);
        }
    }, [props.id])

    useEffect(() => {
        if (props.src)
            setSrc(props.src)
    }, [props.src])

    useEffect(() => {
        if (props?.file) {
            var preview: any = document.getElementById('imagePreview_temp' + idRandom);
            var reader = new FileReader();
            reader.onloadend = function () {
                preview.src = reader.result;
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
        if (!props.src && !props.file && !props.id) {
            setSrc(props.default || "/images/app/logo.png")
        }
        return () => {
        }
    }, [props.src, props.file, props.id])

    return <img
        id={"imagePreview_temp" + idRandom}
        draggable={false}
        className={"object-contain " + props.className}
        src={src}
        loading="lazy"
        style={props.style}
    />
}