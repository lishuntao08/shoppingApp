import { _decorator, Component, find, Label, Node, Sprite } from 'cc';
import { TableViewCell } from '../pulic/TableView/TableViewCell';
import { DataCofnig, GoodTypesDes } from '../DataConfig';
import { CocosTool } from '../pulic/CocosTool';
const { ccclass, property } = _decorator;


export interface CellData {
    type: number,
    dataIndex1: number,//对应数组的下标值
    dataIndex2: number,//对应数组的下标值
    content: string,//内容
}

@ccclass('MyCell')
export class MyCell extends TableViewCell {

    private item1Node: Node = null;
    private item2Node: Node = null;

    /**@description Cell初始化，在onLoad之前 */
    init() {
        this.item1Node = this.node.children[0];
        this.item2Node = this.node.children[1];
        this.item1Node.active = false;
        this.item2Node.active = false;
    }


    willRecycle(): void {
        // this._button.node.off(Node.EventType.TOUCH_END);        
    }

    updateData(v: CellData) {
        this.setItem1Info(v.dataIndex1);
        this.setItem2Info(v.dataIndex2);
    }

    private async setItem1Info(dataIndex: number) {
        let dataCnf = DataCofnig[dataIndex];
        let url = `items/${GoodTypesDes[dataCnf.goodType]}/${dataCnf.id}/1`
        let spr = await CocosTool.Instance.asyncLoadSprites(url);
        find("icon", this.item1Node).getComponent(Sprite).spriteFrame = spr;
        let Lab = find("name", this.item1Node).getComponent(Label);
        CocosTool.Instance.limitString(Lab, dataCnf.name, 280);
        find("prc", this.item1Node).getComponent(Label).string = "₱ " + dataCnf.prc;
        this.item1Node.active = true;
    }

    private async setItem2Info(dataIndex: number) {
        if (dataIndex == -1) return;
        let dataCnf = DataCofnig[dataIndex];
        let url = `items/${GoodTypesDes[dataCnf.goodType]}/${dataCnf.id}/1`
        let spr = await CocosTool.Instance.asyncLoadSprites(url);
        find("icon", this.item2Node).getComponent(Sprite).spriteFrame = spr;
        let Lab = find("name", this.item2Node).getComponent(Label);
        CocosTool.Instance.limitString(Lab, dataCnf.name, 280);
        find("prc", this.item2Node).getComponent(Label).string = "₱ " + dataCnf.prc;
        this.item2Node.active = true;
    }
}


