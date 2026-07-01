import { makeObservable, observable, runInAction } from "mobx";
import { LayoutAnimation } from "react-native";

interface IModal {
    content: any
    id: number
}

class UIService {
    @observable
    modals: IModal[] = [];

    modal_seed: number = 0;


    constructor() {
        makeObservable(this);
    }

    showModal(builder: (resolve, reject) => void): Promise<any> {
        LayoutAnimation.easeInEaseOut();
        return new Promise((resolve, reject) => {
            runInAction(() => {
                let modal_id = this.modal_seed++;
                this.modals.push({
                    content: builder((res) => {
                        for (let i = 0; i < this.modals.length; i++) {
                            if (this.modals[i].id === modal_id) {
                                this.modals.splice(i, 1);
                                break;
                            }
                        }
                        LayoutAnimation.easeInEaseOut();
                        resolve(res)
                    }, (res) => {
                        for (let i = 0; i < this.modals.length; i++) {
                            if (this.modals[i].id === modal_id) {
                                this.modals.splice(i, 1);
                                break;
                            }
                        }
                        LayoutAnimation.easeInEaseOut();
                        reject(res)
                    }),
                    id: modal_id
                });
            })
        });
    }
}

export const uiService = new UIService();