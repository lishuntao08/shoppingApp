import { PageView, _decorator, find, Node } from 'cc';
import { TableViewCell } from '../pulic/TableView/TableViewCell';
import { CellData } from './MyCell';
const { ccclass, property } = _decorator;

const DEF_BANNER_TIMER = 5;

@ccclass('MyBanner')
export class MyBanner extends TableViewCell {

    private bannerNode: Node = null;
    private calTimer: number = 0;

    /**@description Cell初始化，在onLoad之前 */
    init() {
        this.bannerNode = find("BannerView", this.node);
        let pageView = this.bannerNode.getComponent(PageView);
        let curIndex = pageView.getCurrentPageIndex();
        pageView.scrollToPage(curIndex);
    }

    willRecycle(): void {
        // this._button.node.off(Node.EventType.TOUCH_END);

    }

    updateData(v: CellData) {

    }

    protected update(dt: number): void {
        this.calTimer += dt;
        if (!this.bannerNode) return;
        if (this.calTimer >= DEF_BANNER_TIMER) {
            this.calTimer = 0;
            let pageView = this.bannerNode.getComponent(PageView);
            let n = pageView.getPages().length;
            let curIndex = pageView.getCurrentPageIndex();
            let toIndex = (curIndex + 1) >= n ? 0 : curIndex + 1;
            pageView.scrollToPage(toIndex);
        }
    }
}


