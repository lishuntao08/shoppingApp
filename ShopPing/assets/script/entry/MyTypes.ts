import { _decorator, Component, EventTouch, find, Label, Node } from 'cc';
import { TableViewCell } from '../pulic/TableView/TableViewCell';
import { CellData } from './MyCell';
const { ccclass, property } = _decorator;

@ccclass('MyTypes')
export class MyTypes extends TableViewCell {

    private selectIndex: Number = 0;
    private typesListNode: Node = null;

    /**@description Cell初始化，在onLoad之前 */
    init() {
        this.typesListNode = find("TypesView/view/content", this.node);
        for (let i = 0; i < this.typesListNode.children.length; i++) {
            find("select", this.typesListNode.children[i]).active = this.selectIndex == i;
            this.typesListNode.children[i].off(Node.EventType.TOUCH_END);
            this.typesListNode.children[i].on(Node.EventType.TOUCH_END, this.selectTypeBtn, this);
        }
    }


    willRecycle(): void {
        // this._button.node.off(Node.EventType.TOUCH_END);
    }

    updateData(v: CellData) {

    }

    private selectTypeBtn(event: EventTouch) {
        let touchNode = event.target as unknown as Node;
        let touchIndex = touchNode.getSiblingIndex();
        if (touchIndex == this.selectIndex) return;
        this.selectIndex = touchIndex;
        for (let i = 0; i < this.typesListNode.children.length; i++) {
            find("select", this.typesListNode.children[i]).active = this.selectIndex == i;
        }
        dispatch("updateDataByType", touchNode.children[0].getComponent(Label).string);
    }
}


