const {app,BrowserWindow,ipcMain,desktopCapturer,session}=require('electron');
const path=require('path');
let choice=null;
app.whenReady().then(()=>{
  const ses=session.defaultSession;
  ses.setPermissionRequestHandler((wc,perm,cb)=>cb(['media','display-capture','speaker-selection'].includes(perm)));
  ses.setDisplayMediaRequestHandler(async(req,cb)=>{
    const list=await desktopCapturer.getSources({types:['screen','window']});
    const src=list.find(s=>s.id===choice?.id)||list[0];
    cb(choice?.audio?{video:src,audio:'loopback'}:{video:src});
  });
  ipcMain.handle('sources',async()=>(await desktopCapturer.getSources({types:['screen','window'],thumbnailSize:{width:320,height:180}})).map(s=>({id:s.id,name:s.name,thumb:s.thumbnail.toDataURL()})));
  ipcMain.handle('pick',(e,c)=>{choice=c});
  const w=new BrowserWindow({width:1200,height:760,minWidth:820,minHeight:560,backgroundColor:'#050706',autoHideMenuBar:true,title:'Duo',webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true}});
  w.loadFile('index.html');
});
app.on('window-all-closed',()=>app.quit());
