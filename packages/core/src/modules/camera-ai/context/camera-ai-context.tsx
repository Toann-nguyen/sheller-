import { observer } from "mobx-react";
import React, { useContext, useMemo } from "react";
import { v4 } from "uuid";
import { ContactAPI, CustomerAPI, ResourceAPI } from "../../../based/servers";
import { socketAICameraService } from "../../../based/services";
import { ContactModel, CustomerModel } from "../../../models";
import { useCoreStores } from "../../../stores";
interface IProps {
    children: React.ReactNode;
}

export const CameraAIProvider = observer(({ children }: IProps) => {
    const { sessionStore, cameraAIStore } = useCoreStores();
    useMemo(async () => {
        // if (isCallCreate.current) return;
        if (!sessionStore.session) {
            return;
        }
        // socketAICameraService.connect("wss://ai1.8xff.net", () => { });
        // socketAICameraService.connect("ws://10.10.60.212:8005", () => { });

    }, [sessionStore.session])

    function base64toBlob(base64Data) {
        // Remove data:image/xxx;base64, from base64 data
        var base64WithoutPrefix = base64Data.replace(/^data:[^;]+;base64,/, "");

        var byteCharacters = atob(base64WithoutPrefix);
        var byteNumbers = new Array(byteCharacters.length);
        for (var i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        var byteArray = new Uint8Array(byteNumbers);
        return new Blob([byteArray], { type: 'image/png' }); // Adjust the type according to your image format
    }


    const onUpdateHash = async (item, target: CustomerModel | ContactModel, type: "lead" | "customer") => {
        let hash = v4();
        let res = socketAICameraService.updateHash(item, hash);
        let nameImage = v4();
        let idImg = undefined;
        const file = base64toBlob(item.image);
        let preFile = await ResourceAPI.prepare({
            mimetype: "image/jpeg",
            name: nameImage,
        })
        if (preFile.Status) {
            let upload_url = preFile.Data.data.upload_url;
            let formData = new FormData();
            formData.append("file", file);
            let resUpload = await fetch(upload_url, {
                method: 'POST',
                body: formData
            })
            let res1 = await resUpload.json();
            console.log(res1)
            idImg = res1.data.id;
        }
        if (type === "lead") {
            let res = await ContactAPI.updateContact(Number(target.id), { ...target, face_id: hash, avatar_ids: [idImg] });
            if (res.Status) {
                cameraAIStore.faceDetectedPeoples = [hash, ...cameraAIStore.faceDetectedPeoples];
                cameraAIStore.unknownPeoples = cameraAIStore.unknownPeoples.filter(x => x.unknownId !== item.unknownId);
            }
        }
        if (type === "customer") {
            let res = await CustomerAPI.updateCustomer(target.id, { ...target, face_id: hash, avatar_ids: [idImg] });
            if (res.Status) {
                cameraAIStore.faceDetectedPeoples = [hash, ...cameraAIStore.faceDetectedPeoples]
                cameraAIStore.unknownPeoples = cameraAIStore.unknownPeoples.filter(x => x.unknownId !== item.unknownId);
            }
        }

    }

    const onCreateWithHash = async (item, target: CustomerModel | ContactModel, type: "lead" | "customer") => {
        let hash = v4();
        socketAICameraService.updateHash(item, hash);
        if (type === "lead") {
            let res = await ContactAPI.createContact({ ...target, face_id: hash });
        }
        if (type === "customer") {
            let res = await CustomerAPI.createCustomer({ ...target, face_id: hash });
        }
    }

    return <CameraAIContext.Provider value={{ onUpdateHash, onCreateWithHash }}>
        {children}
    </CameraAIContext.Provider>
})


export const CameraAIContext = React.createContext<CameraAIContextType>({
    onUpdateHash: () => { },
    onCreateWithHash: () => { }
})

export type CameraAIContextType = {
    onUpdateHash: (item: any, target: CustomerModel | ContactModel, type: "lead" | "customer") => void;
    onCreateWithHash: (item: any, target: CustomerModel | ContactModel, type: "lead" | "customer") => void;
}

export function useCameraAIContext(): CameraAIContextType {
    return useContext(CameraAIContext)
}