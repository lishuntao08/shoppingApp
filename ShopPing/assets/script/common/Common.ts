import { _decorator, Label, resources, tween } from 'cc';
export class Common {

    private _curGoodId: number = -1;
    get CurGoodId() {
        return this._curGoodId;
    }
    set CurGoodId(v: number) {
        this._curGoodId = v;
    }

    //下单页地址信息
    private _addressInfoData: Object = {};

    get AdressInfoData():any {
        return this._addressInfoData;
    }
    set AdressInfoData(data: Object) {
        this._addressInfoData = data;
    }

    //订单页标题
    private _orderPageTitle = '';

    set OrderPageTitle(data: string) {
        this._orderPageTitle = data;
    }
    get OrderPageTitle() {
        return this._orderPageTitle;
    }

    private static instance: Common; // 全局类的唯一实例

    /**
     * 获取全局类的唯一实例
     */
    public static getInstance(): Common {
        if (Common.instance == null) {
            Common.instance = new Common();
        }
        return Common.instance;
    }

    /**  动态加载资源，可以带回调函数 ，返回promise对象
    * @param url resources文件路径
    * @param type 资源类型
    * @param callback 回调函数
    */
    public load_res(url: string, type: any, callback?: { (value: any): void; (value: any): void; (arg0: any): void; }) {
        return new Promise((resolve, reject) => {
            resources.load(url, type, (err, res: any) => {
                if (err) {
                    reject(err);
                } else {
                    if (callback) {
                        callback(res);
                    }
                    resolve(res);
                }
            });
        })
    }

    // 封装 Tween 动画的函数 
    public playTweenAnimation(node, duration: number, targetProps: any, delay?: number, durationTwo?: number, targetPropsTwo?: any, callback?: Function) {
        console.log(node, targetProps)
        tween(node)
            .to(duration, targetProps)
            .delay(delay)
            .to(durationTwo, targetPropsTwo)
            .call(() => {
                if (callback) {
                    callback();
                }
            })
            .start();
    }

    public truncateText(node: any, maxChars: number) {
        let text = node.getComponent(Label).string;

        if (text.length > maxChars) {
            text = text.substring(0, maxChars) + '...';
        }

        node.getComponent(Label).string = text;
    }
}


