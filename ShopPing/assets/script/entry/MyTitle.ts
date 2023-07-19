import { _decorator, Component, find, Label, Node } from 'cc';
import { TableViewCell } from '../pulic/TableView/TableViewCell';
import { CellData } from './MyCell';
const { ccclass, property } = _decorator;

@ccclass('MyTitle')
export class MyTitle extends TableViewCell {
    /**@description Cell初始化，在onLoad之前 */
    init() {

    }


    willRecycle(): void {
        // this._button.node.off(Node.EventType.TOUCH_END);
    }

    updateData(v: CellData) {
        find("txt", this.node).getComponent(Label).string = v.content;
    }
}


