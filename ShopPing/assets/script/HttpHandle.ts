import { native, sys } from "cc";
import { Http, HttpClient, HttpPackage } from "./pulic/HttpClient";
import Toast from "./pulic/Toast";

const HttpCnf = {
    ipAddr: "https://www.hypergameclub.com:8003",
    ipAddr2: "https://www.hypergameclub.com:8002",
    // ipAddr: "http://123.57.217.78:8003",
    // ipAddr2: "http://123.57.217.78:8002",

    defaultId: "shop_test1",
    version: "9.9.9",

    getDeviceId() {
        if (sys.isNative) {
            return native.reflection.callStaticMethod("com/cocos/game/AppActivity", "getAndroidID", "()Ljava/lang/String;");
        } else {
            return HttpCnf.defaultId;
        }
    }
}

export const HttpDefine = {
    register: "/api/v1/auth/register",
    login: "/api/v1/auth/login",

    depositSucNotice: "/api/v1/cz/re/records/report",       //充值成功通知
    deposit: "/api/v1/cz/re/newrecord",         //充值
    depositRecord: "/api/v1/cz/re/records",     //充值记录

    platform: "/api/v1/platform/info",              //平台接口

}


export class HttpHandle {
    private static m_instance: HttpHandle = null;
    public static get Instance(): HttpHandle {
        if (this.m_instance == null) {
            this.m_instance = new HttpHandle();
        }
        return this.m_instance;
    }

    private _clien: HttpClient = null;
    constructor() {
        this._clien = new HttpClient();
    }

    private _userData: svrLoginData = null;
    public get UserData() {
        return this._userData;
    }
    private _tableConfig: tableConfigData = null;
    public get SvrTableConfig() {
        return this._tableConfig;
    }

    public loginOutClearData() {
        this._userData = null;
    }


    private setLoginData(data1) {
        this._userData = data1;
    }

    public sendDebugReg(userName: string, pwd: string, cb: (isSec: boolean) => void) {//注册 
        let msg = {
            username: userName,
            password: pwd,
            regmac: HttpCnf.getDeviceId()
        };

        this.sendMsg(HttpDefine.register, msg, (data) => {
            let revData = JSON.parse(data);
            if (revData.code == 0) {
                Toast.show("reg success");
                cb(true);
            } else {
                Toast.show(revData.msg ?? "code:" + revData.code);
                cb(false);
            }
        })
    }

    public sendDebugLogin(userName: string, pwd: string, cb: (isSec: boolean) => void) {//注册号登录
        let msg = {
            username: userName,
            password: pwd,
            method: "username" // 设备信息
        };
        this.sendMsg(HttpDefine.login, msg, (data) => {
            let revData = JSON.parse(data);
            if (revData.code == 0) {
                this.setLoginData(revData.data);
                this._userData.nick_name = userName;
                cb(true);
            } else {
                Toast.show(revData.msg ?? "code:" + revData.code);
                cb(false);
            }
        })
    }

    // public userDeposit(payType: string, amount: number, cb?: (data: any, isUpdatePayType: boolean) => void, multiples: number = 100) {//购买
    //     this.sendSafeBlanceMsg(HttpDefine.deposit, { chan: payType, amount: Math.round(amount * multiples), multiples: multiples }, (data) => {
    //         let revData = JSON.parse(data);
    //         if (revData.code == 0) {
    //             dispatch("eventTimer");
    //             cb && cb(revData.data.endpoint, false);
    //         } else if (revData.code == 20400001) {
    //             if (revData.data && revData.data.options) {
    //                 this._tableConfig.re.options = revData.data.options;
    //             }
    //             cb && cb("", true);
    //         }
    //         else {
    //             Toast.show(revData.mgs ?? "system errror");
    //         }
    //     })
    // }

    public userDeposit(payType: string, amount: number, cb?: (data: any, isUpdatePayType: boolean) => void) {//购买
        this.sendSafeBlanceMsg(HttpDefine.deposit, { chan: payType, amount: Math.floor(amount) }, (data) => {
            let revData = JSON.parse(data);
            if (revData.code == 0) {
                dispatch("eventTimer");
                cb && cb(revData.data.endpoint, false);
            } else if (revData.code == 20400001) {
                if (revData.data && revData.data.options) {
                    this._tableConfig.re.options = revData.data.options;
                }
                cb && cb("", true);
            }
            else {
                Toast.show(revData.mgs ?? "system errror");
            }
        })
    }


    public userDepositRecord(page, cb?: (data: serverRecord[]) => void) {//购买记录
        this.sendSafeBlanceMsg(HttpDefine.depositRecord, { page: page, size: 10 }, (data) => {
            let revData = JSON.parse(data);
            if (revData.code == 0) {
                cb && cb(revData.data);
            } else {
                Toast.show(revData.mgs ?? "system errror");
            }
        })
    }

    //获取配置数据
    public sendPlatformMsg(cb: () => void = null) {
        this.sendMsg(HttpDefine.platform, { options: ["im"] }, (data) => {
            let revData = JSON.parse(data);
            if (revData.code == 0) {
                this._tableConfig = {} as tableConfigData;
                this._tableConfig.im = revData.data.im;
            }
            cb && cb();
        })
    }

    public depositSucNotice() {
        if (!this._userData) return;
        this.sendSafeBlanceMsg(HttpDefine.depositSucNotice, {}, (data) => {
            let revData = JSON.parse(data);
            if (revData.code == 0) {
                if (revData.data && revData.data.length > 0) {
                    for (let i = 0; i < revData.data.length; i++) {
                        //Toast.show("Buy Successed");
                        console.log("Buy Successed");
                    }
                }
                if (revData.ees) {

                }
            }
        })
    }


    private sendMsg(api: string, data: Object, cb?: (data: any) => void) {
        let httpPackage = new HttpPackage();
        httpPackage.data.url = HttpCnf.ipAddr + api;
        httpPackage.data.type = Http.Type.POST;
        httpPackage.data.requestHeader = [
            { name: "Content-Type", value: "application/json; charset=utf-8" },
            { name: "TX-Client-Version", value: HttpCnf.version }

        ]
        httpPackage.data.data = data;
        //this._clien.request(httpPackage, cb, (err) => { Toast.show(err.reason); });
        this._clien.request(httpPackage, cb, (err) => { console.error(err.reason) });
    }


    private sendSafeBlanceMsg(api: string, data: Object, cb?: (data: any) => void) {
        let httpPackage = new HttpPackage();
        httpPackage.data.url = HttpCnf.ipAddr2 + api;
        httpPackage.data.type = Http.Type.POST;
        httpPackage.data.requestHeader = [
            { name: "Content-Type", value: "application/json; charset=utf-8" },
            { name: "TX-Client-Version", value: HttpCnf.version },
            { name: "Authorization", value: "Bearer " + this._userData.access_token }
        ]
        httpPackage.data.data = data;
        //this._clien.request(httpPackage, cb, (err) => { Toast.show(err.reason); });
        this._clien.request(httpPackage, cb, (err) => { console.error(err.reason) });
    }

}


