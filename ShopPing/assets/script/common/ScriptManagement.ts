import { _decorator, Component, Node } from 'cc';

import { AddAddress } from '../subpage/AddAddress';
import { Address } from '../subpage/Address';
import { CommodityParticulars } from '../subpage/CommodityParticulars';
import { Login } from '../subpage/Login';
import { OrderPage } from '../subpage/OrderPage';
import { OrderPayment } from '../subpage/OrderPayment';
import { PersonalCenter } from '../subpage/PersonalCenter';
import { Register } from '../subpage/Register';


export default class ScriptManagement {
    
     // 脚本字典
    public scriptDict = new Map();


    constructor() {
        this.addScript();
    }

    public addScript() {
        
        this.scriptDict.set('AddAddress', AddAddress); // 将AddAddress脚本添加到字典中
        this.scriptDict.set('Address', Address); // 将Address脚本添加到字典中
        this.scriptDict.set('CommodityParticulars', CommodityParticulars); // 将CommodityParticulars脚本添加到字典中
        this.scriptDict.set('Login', Login); // 将Login脚本添加到字典中
        this.scriptDict.set('OrderPage', OrderPage); // 将OrderPage脚本添加到字典中
        this.scriptDict.set('OrderPayment', OrderPayment); // 将OrderPayment脚本添加到字典中
        this.scriptDict.set('PersonalCenter', PersonalCenter); // 将PersonalCenter脚本添加到字典中
        this.scriptDict.set('Register', Register); // 将Register脚本添加到字典中

    }

    public getScript(Name) {
        if (this.scriptDict.has(Name)) {
            // 从字典中取出对应脚本
            const Script = this.scriptDict.get(Name);
            return Script;
        }
    }
}


