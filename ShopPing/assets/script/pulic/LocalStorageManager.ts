import { _decorator, Component, Node, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LocalStorageManager')
export class LocalStorageManager {

    private static instance: LocalStorageManager;

    private constructor() {

    }

    public static getInstance(): LocalStorageManager {
        if (!LocalStorageManager.instance) {
            LocalStorageManager.instance = new LocalStorageManager();
        }
        return LocalStorageManager.instance;
    }

    public setItem(key: string, value: any): void {
        localStorage.setItem(key, JSON.stringify(value));
    }

    public getItem(key: string): any {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    }

    public removeItem(key: string): void {
        localStorage.removeItem(key);
    }

    public clear(): void {
        localStorage.clear();
    }


    private getParseJson(data, comData: {}) {
        data = JSON.parse(data);
        for (let key in comData) {
            if (data[key] == null) {
                data[key] = comData[key];
            }
        }
        return data;
    }

    //GSC-------------------------------
    public addAddress(address: any) {
        let addresses = this.getAddresses();
        let isDuplicate = addresses.some((addr: any) => JSON.stringify(addr) === JSON.stringify(address));
        if (!isDuplicate) {
            addresses.push(address);
            this.setItem('addresses', addresses);
        }
    }

    public getAddresses(): any[] {
        return this.getItem('addresses') || [];
    }

    
    public addOrder(order: any) {
        let orders = this.getOrders();
        // 检查order对象的每个属性，如果属性值是undefined，则将其设置为null
        for (let key in order) {
            if (order[key] === undefined) {
                order[key] = null;
            }
        }
        orders.push(order);
        this.setItem('orders', orders);
    }

    public getOrders(): any[] {
        return this.getItem('orders') || [];
    }

    public getAddressByIndex(index: number): any {
        const addresses = this.getAddresses();
        if (index >= 0 && index < addresses.length) {
            return addresses[index];
        }
        return null;
    }

    removeAddressByIndex(index: number) {
        let addresses = this.getAddresses();
        if (index >= 0 && index < addresses.length) {
            addresses.splice(index, 1);
            this.setItem('addresses', addresses);
        }
    }
    

    //对外接口--------------------------------------
    public saveLocalAccountInfo(data: AccountInfo) {
        if (data == null) {
            sys.localStorage.removeItem("accountInfo");
            return;
        }
        sys.localStorage.setItem("accountInfo", JSON.stringify(data));
    }

    public getLocalAccountInfo(): AccountInfo {
        let data = sys.localStorage.getItem("accountInfo");
        let data1 = data ? this.getParseJson(data, new AccountInfo()) : new AccountInfo();
        return data1;
    }
}

export class AccountInfo {
    public userName: string = "";
    public passward: string = "";
    public isAutoLgin: boolean = false;
}

export default LocalStorageManager;


