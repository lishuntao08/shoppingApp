import { _decorator, Component, EventHandler, find, Node, v2, Widget } from 'cc';
import EventComponent from '../pulic/TableView/EventComponent';
import TableView, { TableViewDelegate } from '../pulic/TableView/TableView';
import { CellData, MyCell } from './MyCell';
import { DataCofnig } from '../DataConfig';
const { ccclass, property } = _decorator;

const SPEC_TYPE_NAME = "All";
const SPEC_TITLE = "Hot Product";

@ccclass
export class Entry extends EventComponent implements TableViewDelegate {
    private _datas: CellData[] = [];
    private _tableViewV: TableView = null!;

    private _hotGoodsIndexList = [];

    onLoad() {
        this._tableViewV = find("list", this.node).getComponent(TableView);
        let eventHandlerH = new EventHandler;
        eventHandlerH.component = "Entry";
        eventHandlerH.target = this.node;
        eventHandlerH.handler = "onEvent";
        this._tableViewV.scrollEvents.push(eventHandlerH);
        this._tableViewV.delegate = this;

        this.onD("updateDataByType", this.updateDataByType.bind(this));
        this.onD("eventToTop", this.eventToTop.bind(this));
    }

    protected start(): void {
        this.genHotGoodsIndexList();
        this.updateDataByType(SPEC_TYPE_NAME);
        this.scheduleOnce(() => {
            this._tableViewV.scrollToTop();
        }, 0.5)
    }

    private updateDataByType(typeName: string) {
        this._datas = [];
        this._datas.push({ type: 1, dataIndex1: -1, dataIndex2: -1, content: "" });
        this._datas.push({ type: 2, dataIndex1: -1, dataIndex2: -1, content: "" });
        this._datas.push({ type: 3, dataIndex1: -1, dataIndex2: -1, content: typeName == SPEC_TYPE_NAME ? SPEC_TITLE : typeName });
        let aar = [];
        if (typeName == SPEC_TYPE_NAME) {

            for (let i = 0; i < this._hotGoodsIndexList.length; i++) {
                if (DataCofnig[this._hotGoodsIndexList[i]]) {
                    aar.push(this._hotGoodsIndexList[i]);
                }
                if (aar.length == 2) {
                    this._datas.push({ type: 4, dataIndex1: aar[0], dataIndex2: aar[1], content: "" });
                    aar = [];
                }
            }
        } else {
            for (let i = 0; i < DataCofnig.length; i++) {
                if (typeName == DataCofnig[i].goodType) {
                    aar.push(i);
                }
                if (aar.length == 2) {
                    this._datas.push({ type: 4, dataIndex1: aar[0], dataIndex2: aar[1], content: "" });
                    aar = [];
                }
            }
        }
        if (aar.length == 1) {
            this._datas.push({ type: 4, dataIndex1: aar[0], dataIndex2: -1, content: "" });
        }
        this._tableViewV.reloadData();
    }

    updateCellData(view: TableView, cell: MyCell): void {
        cell.updateData(this._datas[cell.index]);
    }

    tableCellTypeAtIndex(view: TableView, index: number) {
        return this._datas[index].type;
    }

    numberOfCellsInTableView(view: TableView): number {
        return this._datas.length;
    }

    tableCellWillRecycle(view: TableView, cell: MyCell) {
        cell.willRecycle();
    }

    tableData?(view: TableView): any[] {
        throw new Error('Method not implemented.');
    }
    tableDebug?(view: TableView): void {
        throw new Error('Method not implemented.');
    }

    private eventToTop() {
        this._tableViewV.scrollToTop(0.2);
    }

    update(dt: number) {

    }

    private genHotGoodsIndexList() {        
        for (let i = 0; i < DataCofnig.length; i++) {
            this._hotGoodsIndexList.push(i);
        }
        this._hotGoodsIndexList.sort(() => Math.random() - 0.5);
    }


}


