import { Prefab, _decorator, assetManager, instantiate } from 'cc';
import { Common } from './Common';
const { ccclass, property } = _decorator;

@ccclass('UiManager')
export default class UiManager {

    private common: Common;
    //视图map
    public viewPrefabs = new Map();
    private static instance: UiManager; // 全局类的唯一实例


    constructor() {
        this.common = Common.getInstance();
    }

    /**
    * 获取全局类的唯一实例
    */
    public static getInstance(): UiManager {
        if (!UiManager.instance) {
            UiManager.instance = new UiManager();
        }
        return UiManager.instance;
    }

    //初始化
    // public init() {
    //     //加载添加地址页面模块
    //     this.loadView('AddAddress',"prefab/subpage/AddAddress",Prefab);
    //     //加载地址页面模块
    //     this.loadView('Address',"prefab/subpage/Address",Prefab);
    //     //加载商品详情模块
    //     this.loadView('CommodityParticulars',"prefab/subpage/CommodityParticulars",Prefab);
    //     //加载登录模块
    //     this.loadView('Login',"prefab/subpage/Login",Prefab);
    //     //加载订单页模块
    //     this.loadView('OrderPage',"prefab/subpage/OrderPage",Prefab);
    //     //加载下单支付页模块
    //     this.loadView('OrderPayment',"prefab/subpage/OrderPayment",Prefab);
    //     //加载个人中心模块
    //     this.loadView('PersonalCenter',"prefab/subpage/PersonalCenter",Prefab);
    //     //加载注册模块
    //     this.loadView('Register',"prefab/subpage/Register",Prefab);
    // }
    public async init() {
        //加载个人中心模块
        await this.loadView('PersonalCenter', "prefab/subpage/PersonalCenter", Prefab);
        //加载登录模块
        await this.loadView('Login', "prefab/subpage/Login", Prefab);
        //加载商品详情模块
        await this.loadView('CommodityParticulars', "prefab/subpage/CommodityParticulars", Prefab);


        //加载添加地址页面模块
        await this.loadView('AddAddress', "prefab/subpage/AddAddress", Prefab);
        //加载地址页面模块
        await  this.loadView('Address', "prefab/subpage/Address", Prefab);
        //加载订单页模块
        await this.loadView('OrderPage', "prefab/subpage/OrderPage", Prefab);
        //加载下单支付页模块
        await this.loadView('OrderPayment', "prefab/subpage/OrderPayment", Prefab);
        //加载注册模块
        await this.loadView('Register', "prefab/subpage/Register", Prefab);
        //加载地址信息预制体
        await this.loadView('GrayBackground', "prefab/subpage/GrayBackground", Prefab);
        //加载订单信息预制体
        await this.loadView('GrayBackground_order', "prefab/subpage/GrayBackground_order", Prefab);


    }

    //加载视图 
    public async loadView(name, src, type) {
        await this.common.load_res(src, type, (e) => {
            this.viewPrefabs.set(name, instantiate(e));
        });
    }

    // 根据名字获取节点池中的预制体
    public getPrefabFromPool(viewName) {
        // console.log(this.viewPrefabs.has(viewName),'剩余视图')
        //代码
        if (this.viewPrefabs.has(viewName)) {
            // 从对象池中获取对应名字的预制体实例
            const prefab = this.viewPrefabs.get(viewName);
            // 标记预制体为“已使用”
            // prefab.isUsed = true;
            return prefab;
        } else {
            this.loadView(viewName, "prefab/subpage/" + viewName, Prefab);
        }
    }

    // 删除视图，根据传入名字将对应的视图名字从this.viewName中清空
    public removeView(viewName) {
        if (this.viewPrefabs.has(viewName)) {
            // 从节点池中移除对应名字的预制体实例
            this.viewPrefabs.delete(viewName);
            //释放预制体
            // assetManager.releaseAsset(viewName);
        }
    }

    // 删除所有视图
    public removeAllViews() {
        this.viewPrefabs.clear();
    }

}


