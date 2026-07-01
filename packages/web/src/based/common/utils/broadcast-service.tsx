import { IBroadCastMessage } from "src/based/types";

export class BroadcastService {
    private static instance: BroadcastService;
    private channel: BroadcastChannel;
    private observers: Array<(message: IBroadCastMessage) => void> = [];

    private constructor(channelName: string) {
        this.channel = new BroadcastChannel(channelName);

        // Lắng nghe sự kiện từ channel và gọi tới các observer
        this.channel.onmessage = (event) => {
            this.notifyObservers(event.data);
        };
    }

    // Phương thức khởi tạo hoặc trả về instance của Singleton
    public static getInstance(channelName: string): BroadcastService {
        if (!this.instance) {
            this.instance = new BroadcastService(channelName);
        }
        return this.instance;
    }

    // Đăng ký một observer
    public subscribe(observer: (message: IBroadCastMessage) => void) {
        this.observers.push(observer);
    }

    // Hủy đăng ký một observer
    public unsubscribe(observer: (message: IBroadCastMessage) => void) {
        this.observers = this.observers.filter((obs) => obs !== observer);
    }

    // Gửi thông điệp
    public postMessage(message: IBroadCastMessage) {
        this.channel.postMessage(message);
    }

    // Thông báo tới các observer
    private notifyObservers(message: IBroadCastMessage) {
        this.observers.forEach((observer) => observer(message));
    }
}
