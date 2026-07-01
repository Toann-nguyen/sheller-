import { baseUrl } from "core-server";
import { useEffect, useState } from "react";
import { Image, ImageStyle, StyleProp } from "react-native";

interface IProps {
    src?: string;
    default?: string;
    style?: StyleProp<ImageStyle> | undefined;
    id?: string | number;
}

export const ImageView = (props: IProps) => {
    let idRandom = Math.random();
    const [src, setSrc] = useState<string>()

    useEffect(() => {
        if (props.id) {

            // console.log("baseUrl",baseUrl)
            let url = baseUrl + "/api/v1/resources/view/" + props.id //+ `&v=${Date.now()}`
            console.log("url", url)
            setSrc(url);
        }
    }, [props.id])

    useEffect(() => {
        if (props.src)
            setSrc(props.src)
    }, [props.src])

    useEffect(() => {
        if (!props.src && !props.id) {
            setSrc(props.default || "/images/app/logo.png")
        }
        return () => {
        }
    }, [props.src, props.id])
    return <Image source={{ uri: src }} style={props.style} />
}