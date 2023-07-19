import { _decorator, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('LocalStorageManager')
export class LocalStorageManager {
    
    private static instance: LocalStorageManager;
  
    private constructor() {

    }
    
    public static getInstance(): LocalStorageManager {
        if (!LocalStorageManager.instance) {
        LocalStorageManager.instance = new LocalStorageManager();
        }
        return LocalStorageManager.instance;
    }
    
    public setItem(key: string, value: any): void {
        localStorage.setItem(key, JSON.stringify(value));
    }
    
    public getItem(key: string): any {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : null;
    }
    
    public removeItem(key: string): void {
        localStorage.removeItem(key);
    }
    
    public clear(): void {
        localStorage.clear();
    }

}

export default LocalStorageManager;


