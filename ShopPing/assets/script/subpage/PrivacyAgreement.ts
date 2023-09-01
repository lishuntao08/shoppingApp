import { _decorator, Component, EventTouch, find, Node, NodeEventType, sys } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('NewComponent')
export class NewComponent extends Component {

    private UserAgreement: any;

    public onLoad(): void {
        this.UserAgreement = find('UserAgreement',this.node);
    }

    public start() {
        this.UserAgreement.on(Node.EventType.TOUCH_END, this.handleUserAgreement, this)
    }

    private handleUserAgreement(event:EventTouch) {
        sys.openURL("http://www.joy678.com/shopdoc/");
    }

    update(deltaTime: number) {
        
    }
}


