const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('api',{sources:()=>ipcRenderer.invoke('sources'),pick:c=>ipcRenderer.invoke('pick',c)});
