// MÁY ĐỌC KỊCH BẢN + ĐẠO DIỄN: chữ -> cảnh, nhân vật, cử chỉ, góc máy, phụ đề.
// docKB(chữ, {kieu, giongKe}) -> kb;  dungKB(kb, độ dài từng câu) -> TL;  veKB(giây) vẽ khung hình lên canvas C.
const bo=s=>s.normalize('NFC').toLowerCase().trim(),coTu=(s,w)=>new RegExp('(^|[^\\p{L}])'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'($|[^\\p{L}])','u').test(s);
// Named sets in the picker use the same geometry on the server and in the preview.
const School45=(()=>{
 const angles=['Tự chọn','Chính diện','Lệch trái','Lệch phải','Máy cao','Máy thấp','Toàn rộng'];
 const school=[
 ['thu_vien','Thư viện trường','kệ sách, bàn dài, kệ sách','đồng hồ','chậu cây, đèn cây','fae3ba','d49d69',2],
 ['tin','Phòng tin học','bàn máy tính, bàn máy tính, bàn máy tính','tivi treo tường','máy in, tủ kính','c8e1f2','b5c5ce',4],
 ['nhac','Phòng âm nhạc','loa, đàn piano, loa','tranh, rèm cửa','ghế chờ, chậu cây','f4d6bc','bf865a',3],
 ['yte','Phòng y tế trường','tủ kính, giường bệnh','cửa sổ, đồng hồ','bồn rửa, chậu cây','c1eee5','c3d8dc',6],
 ['hop','Phòng họp lớp','bàn dài, bục giảng','bảng đen "12A1", bản đồ','kệ sách, quạt cây','f7e7ad','b9865d',2],
 ['clb','CLB truyền thông','loa, sô pha #28778c, loa','bảng thông báo, tivi treo tường','bàn máy tính, đèn cây','ffd6cf','b36a53',5],
 ['on','Góc ôn thi cuối lớp','bàn học, kệ sách','bảng đen "ÔN THI", lịch','bàn dài, chậu cây','cce6d2','c19c69',3],
 ['tu','Dãy tủ lớp học','tủ quần áo, tủ quần áo, ghế chờ','bảng thông báo','chậu cây, thùng hàng','d4dcee','b1c8cf',6],
 ['theduc','Phòng thể chất','giá tạ, máy tập, giá tạ','đồng hồ, cửa sổ','quạt cây, ghế chờ','bcdde3','bf8b60',4],
 ['bancong','Góc cửa sổ lớp','bàn dài, chậu cây','rèm cửa #6fa8ba, cửa sổ','kệ sách, bàn làm việc','ffedca','daa674',2],
 ['doan','Phòng Đoàn trường','kệ sách, bàn làm việc, chậu cây','bản đồ, đồng hồ','máy in, tủ kính','c7dee9','cea473',3],
 ['tuhoc','Phòng tự học','bàn dài, bàn dài','bảng đen "TỰ HỌC", cửa sổ','kệ sách, quạt cây','e4ecca','bd9069',6]
 ];
 const home=[
 ['den','Bàn học đêm','đèn cây, bàn học, kệ sách','cửa sổ, lịch','tủ quần áo, chậu cây','c3c5ed','93654c',2,1],
 ['game','Góc gaming','loa, bàn máy tính, loa','áp phích, kệ treo tường','tủ kính, đèn cây','c0baf6','6d7395',5,1],
 ['nang','Giường bên cửa sổ','chậu cây, giường #f5ae53','rèm cửa #f59b63, tranh','tủ quần áo, kệ sách','ffe2a9','dea267',3],
 ['soi','Góc soi gương','giá treo quần áo, bàn gương, đèn cây','đồng hồ','tủ quần áo, chậu cây','ffdce4','deab91',2],
 ['sach','Góc đọc truyện','kệ sách, sô pha #cf8750, kệ sách','đèn tường','bàn cà phê, đèn cây','fff1cb','b68a60',4],
 ['do','Góc thay đồng phục','tủ quần áo, giá treo quần áo','gương, lịch','đèn cây, chậu cây','c3e5da','d2aa89',6],
 ['dan','Góc tập đàn','đàn piano, kệ sách','tranh, cửa sổ','loa, đèn cây','ead7f5','b4896d',3],
 ['skincare','Bàn skincare','chậu cây, bàn gương, tủ kính','kệ treo tường','đèn cây, ghế chờ','fae0de','e4b6a4',4],
 ['ban','Phòng hai anh em','giường #6686c5, giường #dd785d','tranh, cửa sổ, lịch','quạt cây, tủ quần áo','d3e9fa','b98857',6],
 ['choi','Góc xem phim','loa, tivi, loa','kệ treo tường, tranh','sô pha, đèn cây','e2cff4','8b7797',5,1],
 ['thi','Phòng mùa ôn thi','bàn học, giường #73b6a5','bảng thông báo, lịch','kệ sách, quạt cây','dff5d7','dcad74',2],
 ['ngu','Phòng ngủ đèn vàng','đèn cây, giường #ed9b9d, chậu cây','tranh, rèm cửa #945d92','tủ quần áo, bàn học','f2c8b8','c28569',3,1]
 ];
 const ids=[];
 for(const [i,[code,ten,back,wall,side,t,f,angle,night]] of [...school,...home].entries()){
  const id='hs45_'+code;ids.push(id);
  const L=['sau: '+back,'tường: '+wall,'bên: '+side,'trần: '+(i<12?'đèn dài':night?'dây đèn':'đèn tròn')];
  const d=taoCanh(id,{ten,L,tuong:'#'+t,san:'#'+f,kieu:[1,3,7,19].includes(i)?'gạch':'gỗ',buoi:night?['nha','nhaSang']:['nhaSang','nha']},{thpt:true,goi:[ten.toLowerCase()],angle45:angle});
  const make=d.dung;
  d.dung=function(L,b){
   make.call(this,L,b);this.ve_=null;
   if(i===13||i===21){
    for(const x of [-1.6,1.6])L.hop(x,0.14,4.83,x+.035,2.7,4.86,x<0?'#36efff':'#ff56af',6);
    L.hop(-1.6,2.7,4.83,1.635,2.74,4.86,'#a07bff',6);
   }
   if(i===19){
    for(let j=0;j<4;j++){
     const x=-.49+j*.11,h=.88+.04*(j%3);
     L.hop(x,.75,4.38,x+.07,h,4.47,['#ed9490','#67b1a3','#bf84d2','#ecaa4a'][j]);
     L.hop(x+.01,h,4.39,x+.06,h+.04,4.46,'#ffffff');
    }
   }
  };
  if(night)d.theo={nha:{amb:i===13?[.53,.52,.86]:[.85,.68,.64]}};
 }
 return {angles,ids,split:school.length};
})();

// Each set has its own blocking, palette and default camera.
const World46=(()=>{
 const sets=[
 ['Cầu thang dãy A','chậu cây','cửa sổ, bảng thông báo','ghế chờ','c9e6dc'],
 ['Hành lang khu B','cửa ra vào, ghế chờ, máy bán nước','bảng thông báo, cửa sổ','chậu cây','ffe1b1'],
 ['Sân trường ngày mưa','tòa nhà, cây hoa, ghế đá','hàng rào, cây','THPT Lốp Trưởng','899cab'],
 ['Lớp 12A bên cửa sổ','bàn dài, bục giảng','cửa sổ, bảng đen "12A"','quạt cây, kệ sách','ffefbf'],
 ['Phòng thí nghiệm','tủ kính, bồn rửa, tủ kính','bảng đen "HÓA HỌC"','bàn dài, chậu cây','add7dc'],
 ['Phòng mỹ thuật','kệ sách, bàn dài','tranh, tranh, tranh','chậu cây, đèn cây','ffcfbd'],
 ['Khán đài sân bóng','ghế đá, ghế đá, ghế đá','cây, cột đèn','ĐỘI TUYỂN TRƯỜNG','87bba2'],
 ['Góc sân tập tạ','máy tập, giá tạ, máy tập','gương, đồng hồ','loa, quạt cây','a6b5d0'],
 ['Hội trường văn nghệ','loa, đàn piano, loa','rèm cửa #b23e55, rèm cửa #b23e55','chậu cây, loa','ffe2a2'],
 ['Cổng phụ tan học','xe đạp, cổng, xe máy','cây hoa, hàng rào','THPT Lốp Trưởng','d4ae84'],
 ['Phòng nam sinh mê bóng đá','giường #317e94, tủ quần áo','áp phích, cửa sổ','giá tạ, ghế chờ','b2d7f4'],
 ['Phòng nữ sinh màu đào','bàn gương, giường #df8f93','rèm cửa, tranh','đèn cây, chậu cây','ffe0cd'],
 ['Góc gaming đèn tím','loa, bàn máy tính, loa','áp phích','tủ kính, ghế chờ','644f87'],
 ['Bàn skincare cạnh cửa sổ','tủ kính, bàn gương','cửa sổ, kệ treo tường','chậu cây, đèn cây','ffe5e7'],
 ['Phòng ngủ nhỏ gác mái','kệ sách, giường #72998a','tranh, đèn tường','thùng hàng, quạt cây','efd1a4'],
 ['Phòng trọ hai anh em','giường #344989, giường #cc7040','đồng hồ, lịch','tủ lạnh, quạt cây','c0cfd3'],
 ['Góc học bài khuya','đèn cây, bàn làm việc, kệ sách','bản đồ, lịch','chậu cây, tủ kính','aa909c'],
 ['Góc thay đồ đi học','giá treo quần áo, tủ quần áo','gương, đồng hồ','ghế chờ, thùng hàng','c6dcc5'],
 ['Phòng tắm xanh bạc hà','bồn rửa, bồn tắm','gương, khăn treo','chậu cây, máy giặt','a9e5da'],
 ['Bếp nhỏ phòng trọ','tủ lạnh, bếp, bồn rửa','tủ treo, cửa sổ','bàn ăn, thùng hàng','fff1ca'],
 ['Quán trà sữa tan học','quầy, tủ kính','bảng giá','bàn cà phê, chậu cây','ffc6cf','TRÀ SỮA'],
 ['Tiệm ăn vặt','lò nướng, quầy, tủ lạnh','bảng giá','bàn ăn, kệ hàng','ffdf96','ĂN VẶT'],
 ['Quán net cuối phố','bàn máy tính, bàn máy tính, bàn máy tính','điều hòa','loa, máy bán nước','444674','GAME'],
 ['Tiệm sách gần trường','kệ sách, quầy, kệ sách','tranh','kệ sách, chậu cây','dbb98d','NHÀ SÁCH'],
 ['Đường đạp xe đi học','nhà, xe đạp, cây','hàng rào, cây hoa','','c0b69d'],
 ['Trạm xe buýt','xe buýt, ghế đá','cột đèn, thùng rác','BẾN XE BUÝT','a4b8c4'],
 ['Công viên ven hồ','cây, hồ nước, ghế đá','cây hoa, cột đèn','','98c484'],
 ['Xe bánh mì đầu ngõ','nhà, quầy hàng, xe đạp','cây, thùng rác','BÁNH MÌ','dbb87b'],
 ['Khu vui chơi buổi chiều','cầu trượt, đu quay','ghế đá, cây hoa','','e5ba89'],
 ['Chợ đêm cuối tuần','lều, quầy hàng, lều','cột đèn, cây','CHỢ ĐÊM','827a8c']
 ];
 const ids=sets.map(([ten,back,wall,side,color,sign],i)=>{
  const id='w46_'+i,out=[2,6,9].includes(i)||i>=24,night=[12,16,22,29].includes(i);
  const L=['sau: '+back,...(out?['bên: '+wall]:['tường: '+wall,'bên: '+side,'trần: '+(night?'dây đèn':i===8?'đèn chùm':'đèn dài')])];
  if(out?side:sign)L.push('biển: "'+(out?side:sign)+'" #257481');
  const d=taoCanh(id,{ten,L,ngoai:out,tuong:'#'+color,san:out?'#'+color:i>=10&&i<18?'#b78261':'#c9beb0',kieu:i>=10&&i<18?'gỗ':'gạch',buoi:out?night?['dem','chieu','sang']:i===28||i===9?['chieu','sang','dem']:['sang','chieu','dem']:night?['nha','nhaSang']:['nhaSang','nha']},{thpt:true,goi:[ten.toLowerCase()],angle45:1+i*5%6});
  d.dress46=i===6||i===7?1:i<10?0:i<20?3:2;
  const build=d.dung;
  d.dung=function(m,b){
   build.call(this,m,b);this.ve_=null;
   if(i===0||i===6)for(let j=0;j<9;j++){
    const x=i===0?j*.32-1.4:-3,z=i===0?3.4:3.85+j*.27;
    m.hop(x,0,z,i===0?x+.32:3,.18*(j+1),i===0?4.96:z+.27,j%2?'#c28a67':'#ffe3bc');
   }
   if(i===12||i===22)for(const y of [1.98,2.12,2.26])m.hop(-2.5,y,4.88,2.5,y+.045,4.9,y===2.12?'#4beeff':'#ef68de',6);
   if([4,13,20].includes(i))for(let j=0;j<6;j++){
    const x=-.45+j*.15,h=.91+j%3*.05;
    m.hop(x,.75,4.42,x+.09,h,4.5,['#ed888f','#85c4cf','#ffc560'][j%3]);
    m.hop(x+.01,h,4.43,x+.08,h+.05,4.49,'#fffafa');
   }
  };
  return id;
 });
 return {ids};
})();
// Keep the identity used by the dialogue timeline independent of the costume.
const Closet46=(()=>{
 const faces=[
 ['Bảo','Layer nâu hạt dẻ',8,'643b31',1.02],['Khoa','Hai mái đen · kính',9,'241c28',.99,1],['Sơn','Mullet xanh than',10,'24384a',1.04],['Đạt','Xoăn nâu đồng',11,'934a30',.96],['Quân','Đầu đinh · da ngăm',7,'29202a',1.05,0,1],
 ['Kiên','Chải lệch · kính',5,'704239',1,1],['Hải','Tóc xù nâu đỏ',0,'7d3933',.97],['Lâm','Hai mái màu khói',9,'615972',1.03],['Tùng','Layer đen · kính',8,'211b25',.95,1],['Vinh','Xoăn đen · da ngăm',11,'221e2a',1.01,0,1],
 ['Nhi','Tóc dài đen · kính',3,'211b25',.94,1],['Thư','Búi cao nâu',4,'6d3e31',.99],['Hân','Búi sau nâu đỏ',1,'813730',.93],['Trâm','Hai mái nâu · kính',9,'513231',.97,1],['Chi','Tóc dài tím khói',3,'594d68',1],
 ['My','Búi cao đen · kính',4,'27222d',.95,1],['Diệp','Layer nâu đồng',8,'994f35',.98],['Yến','Búi sau đen · da ngăm',1,'201d23',.96,0,1],['Quỳnh','Tóc dài màu mật ong',3,'b9753e',.97],['Ngân','Tóc xoăn nâu · kính',11,'5b3635',.94,1]
 ];
 const clothes=[
 ['Sơ mi trắng cà vạt','ca_vat','fafaff','232e50'],['Sơ mi thiên thanh','so_mi','aed7f8','273859'],['Blazer xanh than','vest','354669','21263b',1],['Sơ mi kem','so_mi','fff1ca','543a32',1],['Áo lớp xanh ngọc','stripe46','3ab6ac','18283d'],['Áo lớp tím','badge46','8272be','34354c'],['Sơ mi hồng phấn','ca_vat','ffd7d9','36294a',1],['Blazer rượu vang','vest','904557','292338',1],
 ['Bóng đá đỏ số 7','seven46','d53542','252d42'],['Bóng rổ xanh số 12','team46','205cc4','192953'],['Thể dục trắng sọc','stripe46','f7f8ff','293b78'],['Thể thao cam','team46','ec7234','3b3543'],['Tập luyện xanh lá','seven46','167d62','273932'],['Thể thao đen sọc','stripe46','302f43','1f1b30'],['Áo đội vàng','badge46','fbc948','333557'],
 ['Hoodie xanh biển','hood46','366fc3','242939',1],['Varsity đỏ đô','varsity46','992f46','365679',1],['Sweater sọc kem','stripe46','ffecbe','564533',1],['Hoodie tím','hood46','936abe','35334e',1],['Áo thun rộng và jeans','badge46','ffad74','476e9b'],['Varsity xanh rêu','varsity46','396658','293541',1],['Áo hoa mùa hè','hoa','c34e69','f3e1cc'],['Sweater hồng','badge46','ee92aa','50394e',1],
 ['Đồ ngủ trăng sao','sleep46','474d89','383e75',1],['Bộ thun bạc hà','stripe46','93ded5','3b6767'],['Pijama hoa đào','hoa','ff9b9f','da7887',1],['Áo nhà màu be','tron','efce9b','815c49'],['Pijama xanh','sleep46','418cae','316586',1],['Áo thun sọc cam','stripe46','f39952','384259'],['Bộ ngủ tím nhạt','sleep46','af94d4','8669a9']
 ];
 function slot(id){
  const key=gocCanh(id),d=KHO[key]||{};
  if(d.dress46!=null)return d.dress46;
  if(/bong_da_thpt|bong_ro_thpt|hs45_theduc/.test(key))return 1;
  if(School45.ids.indexOf(key)>=School45.split||/^(phong_ngu|phong_tro|ky_tuc_xa|nha_ve_sinh|phong_tam|phong_giat)$/.test(key))return 3;
  return d.thpt||key==='lop_hoc'?0:2;
 }
 function save(v){
  v.tu=1;v.goi=undefined;v.id='tu_46_'+maBam(JSON.stringify(v));VAI[v.id]=v;return v.id;
 }
 function apply(kb,desc){
  const school=kb.canh.some(c=>KHO[c.id]?.thpt||c.id==='lop_hoc');
  for(const [j,[name,id]] of Object.entries(kb.vai).entries()){
   const d=desc.get(bo(name))||'',p=VAI[id],base=vaiGoc(id);
   const model=Number(d.match(/\[mẫu (\d+)\]/i)?.[1])-1,mode=d.match(/\[đồ (\d+)\]/i)?.[1];
   if(!p||! /^(nam|nu|ban_nam2?|ban_nu2?)$/.test(base)||p.mat?.gia||p.mu||p.non||p.rau||p.tap||p._troc)continue;
   if(mode==null&&!faces[model]&&(!school||/đồng phục|sơ mi|áo|quần|váy|hoodie|giày|dép|vest|đồ |trang phục/i.test(d)))continue;
   const seed=(kb.ward46??kb.look43??0)+j*3, v={...p,goc:base,dress46:{seed,fixed:Number(mode)||0}};
   if(faces[model]&&!!p.nu===(model>=10)){
    const idx=(model+ (kb.look43||0))%10+(p.nu?10:0);
    const [,label,toc,hex,sc,kinh=0,tan]=faces[idx];
    Object.assign(v,{toc,toc_:doi2('#'+hex),sc,bang:0,mat:{...p.mat,kinh}});
    if(tan)v.da=doi2('#c88a62');
    const card=kb.cast23?.find(x=>x.name===name);
    if(card)Object.assign(card,{look:label,shape:toc,hairColor:v.toc_[0],signature:JSON.stringify([idx,v.mat,mode])});
   }
   kb.vai[name]=save(v);
   const row=kb.cast23?.find(x=>x.name===name);
   if(row){
    const looks=kb.canh.filter(c=>c.ds.includes(name)).map(c=>dress(v.id,c.id));
    row.outfits=[...new Set(looks.map(key=>clothes[VAI[key].outfit46][0]))];
    if(looks.length)row.color=VAI[looks[0]].ao[0];
   }
  }
 }
 function dress(id,scene){
  const p=VAI[id],cfg=p?.dress46;if(!cfg)return id;
  const group=slot(scene),start=[0,8,15,23][group],len=[8,7,8,7][group];
  const i=clothes[cfg.fixed-1]?cfg.fixed-1:start+cfg.seed%len;
  const key=id+'_o'+i;if(VAI[key])return key;
  const [,aoK,a,q,taydai=0]=clothes[i];
  VAI[key]={...p,id:key,outfit46:i,aoK,ao:doi2('#'+a),quan:doi2('#'+q),co:doi2(i%2?'#faf7ee':'#354365'),giay:doi2(i>=23?'#efbf85':i%2?'#292838':'#fafafa'),taydai,vay:p.nu&&i<8?.42:0,bung:i===19?.055:p.bung};
  return key;
 }
 return {faces,clothes,apply,dress,slot};
})();
const NOI_={ // tên gọi trong kịch bản
 san_nha_que:['sân nhà quê','sân nhà','nhà quê','ngoài sân','sân nhà ở quê','quê nhà','ở quê','về quê'],nha_que_trong:['trong nhà','nhà quê, trong nhà','bếp nhà quê','bếp nhà','mâm cơm','bữa cơm','trong nhà quê','nhà mẹ'],van_phong:['văn phòng','phòng tư vấn','trung tâm tư vấn','trung tâm du học','công ty','phòng họp','phòng phỏng vấn','phòng làm việc'],san_bay:['sân bay','nhà ga sân bay'],may_bay:['máy bay','trên máy bay'],pho_dem:['phố đêm','phố đài loan','chợ đêm','đường phố','phố','ngoài đường','đài bắc'],cua_hang:['cửa hàng tiện lợi','cửa hàng','siêu thị','quán trà sữa'],ga_tau:['ga tàu','sân ga','ga tàu điện','tàu điện','chuyến tàu','bến xe'],lop_hoc:['lớp học','phòng học','thư viện','giảng đường'],cong_truong:['cổng trường','trường đại học','sân trường','trường học','khuôn viên trường'],xuong:['xưởng','nhà máy','kho hàng','xưởng làm việc','xưởng đài loan'],
 phong_giat:['phòng giặt','máy giặt','tiệm giặt','chỗ giặt đồ','nhà giặt'],nha_ba_chu:['nhà bà chủ','nhà bà chủ nhà','nhà chủ nhà','phòng khách','nhà cô chủ'],
 canh_dong:['cánh đồng','ruộng lúa','đồng lúa','ngoài đồng','đường làng'],phong_tro:['phòng trọ','ký túc xá','phòng ngủ','căn phòng','nhà trọ'],quan_mi:['quán mì','quán ăn','bếp quán','nhà hàng','quán mì bò','quán cơm','quán cà phê','quán'],
 lang_da:['làng cổ','cây đa','giếng nước','đầu làng','cổng làng','làng quê','trong làng','ngôi làng','giếng'],nha_tranh:['nhà tranh','túp lều','căn nhà tranh','sân nhà tranh','lều tranh'],trong_nha_tranh:['trong nhà tranh','bếp lửa','trong lều','trong túp lều','bếp xưa'],rung_than:['rừng thần','rừng','khu rừng','rừng sâu','trong rừng'],ao_sen:['ao sen','đầm sen','bờ ao','ao'],ben_song:['bến sông','bờ sông','dòng sông','sông'],cho_que:['chợ quê','phiên chợ','chợ'],cung_vua:['cung vua','ngai vàng','trong cung','đại điện','hoàng cung'],san_rong:['sân rồng','trước cung điện','cung điện','sân đình','kinh thành','lễ hội'],hang_kho_bau:['hang kho báu','hang đá','hang động','hang','kho báu'],thuy_cung:['thủy cung','long cung','dưới biển','dưới nước','đáy biển'],nui_tien:['núi tiên','trên núi','cõi tiên','thiên đình','trên mây','đỉnh núi','tiên giới']};
for(const[id,D]of Object.entries(KHO))if(D.goi&&!NOI_[id]){const x=new Set([bo(D.ten),'ký túc xá','quán trà sữa','phòng phỏng vấn']);for(const k in NOI_)NOI_[k]=NOI_[k].filter(n=>!x.has(n)||!D.goi.includes(n)&&n!==bo(D.ten));NOI_[id]=D.goi;}
const NOI_GAN={'bệnh viện':'van_phong','phòng bệnh':'van_phong','ngân hàng':'van_phong','khách sạn':'van_phong','biệt thự':'nha_ba_chu','công trường':'xuong','xóm trọ':'phong_tro','sân thượng':'pho_dem','công viên':'cong_truong','hầm xe':'xuong','xe khách':'may_bay','taxi':'pho_dem','ô tô':'pho_dem','nhà vệ sinh':'phong_tro','vườn':'san_nha_que','biển':'ben_song','suối':'ben_song','đền':'lang_da','chùa':'lang_da','miếu':'lang_da'};
const AMB={san_nha_que:'que',canh_dong:'que',lang_da:'que',nha_tranh:'que',ao_sen:'que',ben_song:'que',rung_than:'dem',nui_tien:'que',san_bay:'san_bay',may_bay:'may_bay',pho_dem:'pho',cho_que:'pho',ga_tau:'pho',cong_truong:'que',xuong:'xuong',quan_mi:'bep',phong_tro:'phong',phong_giat:'xuong',trong_nha_tranh:'dem'};
function timNoi(s){s=bo(s);if(KHO[s])return{id:s};let b=null,d=0;for(const[id,L]of Object.entries(NOI_))for(const n of[bo(KHO[id].ten),...L]){const k=n.length+(KHO[id].tu?.5:0);if(k>d&&coTu(s,n)){d=k;b=id;}}if(b)return{id:b};for(const[n,id]of Object.entries(NOI_GAN))if(coTu(s,n))return{id,gan:n};return null;}
const timBuoi=(s,id)=>{s=bo(s);const w=/đêm|tối|khuya/.test(s)?'dem':/chiều|hoàng hôn/.test(s)?'chieu':/sáng|trưa|ban ngày|bình minh/.test(s)?'sang':null,B=KHO[id].buoi;const v=w==='dem'?'nha':'nhaSang';return w&&B.includes(w)?w:w&&B.includes(v)?v:B[0];};
// đoán nét mặt, cử chỉ từ lời khi kịch bản không ghi
const DOAN_E=[['khoc',/khóc|nước mắt|nức nở|òa lên/],['ngac',/giật mình|bất ngờ|hóa ra|không ngờ|bỗng|đột nhiên|sững|hoảng|sốc|\?!|cái gì/],['gian',/tức giận|nổi giận|quát|mắng|đuổi|độc ác|cút/],['buon',/buồn|nhớ nhà|nhớ mẹ|một mình|cô đơn|lo lắng|mệt|tủi|đói|rét|thở dài|xin lỗi|trượt|nợ|hối hận|nghèo/],['cuoi',/cười|vui|mừng|hạnh phúc|cảm ơn|thành công|đậu rồi|đỗ|tuyệt|thích quá/]];
const DOAN_C=[['gọi điện',/gọi điện|gọi về|điện thoại reo|nghe máy|a ?lô|alo|mẹ gọi/],['xem điện thoại',/nhắn tin|tin nhắn|điện thoại|mở máy|zalo|facebook/],['lắc đầu',/tôi lắc đầu/],['ăn',/bát mì|ăn mì|ăn cơm|bữa tối|gói mì|bát cơm|húp/],['cầm hộ chiếu',/hộ chiếu|visa|vé máy bay|tấm vé|cầm vé/],['quỳ',/quỳ/],['chắp tay',/van xin|cầu xin|khấn|lạy/],['cúi chào',/cúi đầu|xin lỗi|cảm ơn|dạ thưa|xin chào|chào /],['ôm',/ôm chầm|ôm lấy|ôm mẹ|ôm con/],['nhảy mừng',/reo lên|nhảy lên|sung sướng/],['lau mồ hôi',/mồ hôi|mệt lả|kiệt sức/],['làm việc',/làm thêm|rửa bát|dọn dẹp|lau bàn|đi làm|cấy lúa|quét nhà|nấu cơm|tan ca|ca làm/],['suy nghĩ',/nghĩ|tính toán|tự hỏi|phân vân|học bài|đếm lại/],['chạy',/chạy/],['đi',/bước đi|lên đường|đi bộ|đi mãi|bước xuống|bước ra|cuốc bộ/],['chỉ tay',/chỉ tay|chỉ vào|kia kìa/],['vẫy tay',/vẫy|tạm biệt/],['lau nước mắt',/khóc|nước mắt/],['ngồi',/ngồi/],['lắc đầu',/không được|lắc đầu|không phải/],['gật đầu',/gật đầu|đồng ý|vâng/]];
const doanE=s=>{s=bo(s);const m=DOAN_E.find(([,r])=>r.test(s));return m&&m[0];},doanC=s=>{
 s=bo(s);
 for(const [k,rx] of DOAN_C){
  const m=rx.exec(s);
  if(!m||phuDinh15(s.slice(0,m.index)))continue;
  if(k==='xem điện thoại'&&/số điện thoại/.test(s)&&!/nhìn|mở máy|nhắn tin|lướt/.test(s))continue;
  return k;
 }
};
const G_NAM=['Hải Đăng','Quốc Tuấn','Minh Đức','Thiện Minh','Xuân Vĩnh','Phạm Tuyên','Thanh Bình','Adam bựa'],G_NU=['Trúc Ly','Ngọc Huyền','Mai Anh','Quỳnh Anh','Ngọc Linh','Đoan Trang'];
const LENH=/^\s*(TÊN|CẬN|ĐẾM|CHỮ BÌA|KIỂU|KHUNG|NHẠC|VAI|NGƯỜI KỂ|CẢNH|DIỄN|KỂ|VÀO|RA|CHỮ|XOÁY|KẾT|BẢNG|NGUỒN|DẤU|NGHĨ|BÀI ĐĂNG)\s*(\([^)]*\))?\s*:/i;


const gelMacDinh='sp_ba1bd8f7e86c4f9b93b3', anhSanPham=new Map();
async function napSanPham(kb){
 const ids=new Set(kb.canh.flatMap(c=>c.muc.map(x=>x.sp?.id)).filter(Boolean));
 for(const id of ids){
  if(anhSanPham.has(id))continue;
  const im=new Image();
  im.src=window.docAnhSP?await window.docAnhSP(id):'/kc/nen/'+id+'.png';
  try{await im.decode()}catch{throw Error('Không tải được ảnh sản phẩm. Hãy chọn lại ảnh.')}
  anhSanPham.set(id,im);
 }
}
function veSanPham(g,sp,u,view,f){
 const im=anhSanPham.get(sp.id);
 if(!im)throw Error('Ảnh sản phẩm chưa tải xong');
 const bg=g.createRadialGradient(W/2,1220,50,W/2,1220,1050);
 bg.addColorStop(0,'#fffdf1');bg.addColorStop(1,'#a4d9cf');
 g.save();g.fillStyle=bg;g.fillRect(0,0,W,H);
 const k=Math.min(820/im.width,778/im.height)*sp.size/100*(1-.09*Math.exp(-5*u));
 const w=k*im.width,h=k*im.height;
 g.shadowColor='#16383244';g.shadowBlur=38;g.shadowOffsetY=24;
 if(view==='mic'){
  // HALFSUN photo has the inline controls in the lower right.
  g.translate(W/2,1190);g.rotate(.52*mem(f*2));
  const z=(1.5+.76*mem(f*1.7))*100/sp.size;
  g.scale(z,z);g.drawImage(im,-w*.708,-h*.735,w,h);
 }else{
  const dy=view?27*(1-2*f):0;
  g.drawImage(im,(W-w)/2,1220-h/2+dy,w,h);
 }
 g.restore();
}
// V2.1.1: only CẬN may consume image metadata. Keep caption spelling intact.
function docThuongHieu(s){
 return s.replace(/\bHALFSUN\b/gi,'Háp sân');
}
// Generate actual scenery and collision boxes before staging. No per-frame randomness.
const Set44=(()=>{
 const room=[
 ['góc học tập','giường, bàn làm việc','cửa sổ, lịch','quạt cây, kệ sách'],
 ['kệ sách','kệ sách, giường, chậu cây','tranh, đồng hồ','đèn cây, tủ quần áo'],
 ['góc giải trí','giường, tivi','áp phích, rèm cửa','loa, chậu cây'],
 ['góc thay đồ','bàn gương, giường','rèm cửa, tranh','tủ quần áo, đèn cây'],
 ['phòng tối giản','đèn cây, giường','cửa sổ, kệ treo tường','chậu cây']
 ];
 const bath=[
 ['bồn tắm','bồn tắm, bồn rửa','gương, khăn treo','chậu cây'],
 ['hai chậu rửa','bồn rửa, bồn rửa','gương, gương, đèn tường','tủ kính'],
 ['góc giặt','máy giặt, bồn rửa, chậu cây','gương, tủ treo','giá treo quần áo'],
 ['cửa sổ','chậu cây, bồn rửa, bồn tắm','gương, cửa sổ','chậu cây'],
 ['kệ khăn','tủ kính, bồn rửa','gương, kệ treo tường, khăn treo','chậu cây']
 ];
 const school=[
 ['bục giảng','bục giảng, chậu cây','','bàn dài, kệ sách'],
 ['cuối lớp','kệ sách, bàn dài','bảng thông báo, bản đồ','quạt cây, bàn làm việc'],
 ['dãy cửa sổ','bàn làm việc, bàn làm việc','','chậu cây, kệ sách'],
 ['lớp đa phương tiện','loa, bàn dài, loa','tivi treo tường, áp phích','bàn dài, chậu cây'],
 ['góc đọc sách','kệ sách, bàn làm việc, kệ sách','tranh, đồng hồ','bàn dài, quạt cây']
 ];
 const garden=[
 ['ghế đá','cây, ghế đá, cây hoa','','bụi cây, cột đèn'],
 ['gốc cây','ghế đá, cây, bụi cây','','cây hoa, ghế đá'],
 ['sân lát gạch','tòa nhà, cây hoa, ghế đá','','cột đèn, chậu cây'],
 ['vườn hoa','cây hoa, bụi cây, cây hoa','','ghế đá, cây'],
 ['đài phun nước','cây, hồ nước, cây','','bụi cây, ghế đá']
 ];
 const themes={lop_hoc:school,phong_ngu:room,ky_tuc_xa:room,phong_tro:room,nha_ve_sinh:bath,san_phuong:garden};
 const palettes=[['#b8dafa','#876ead','#bed3e8','xanh'],['#fce6b6','#ae6851','#ce975f','kem'],['#c6ebdb','#238e80','#7da9a5','bạc hà'],['#ffcdc7','#bc6172','#be9785','hồng'],['#d9caf9','#6366a8','#8986ac','tím']];
 function make(id,n){
  const rows=themes[id];if(!rows)return id;
  const key=id+'_set44_'+n;if(KHO[key])return key;
  const out=rows===garden,rev=n>=5;
  const [name,back,wall,side]=rows[n%5], [tuong,accent,san,tone]=palettes[(n+(rev?2:0))%5];
  const order=x=>(rev?x.split(', ').reverse().join(', '):x);
  const L=['sau: '+order(back).replace('giường','giường '+accent),'bên: '+order(side)];
  if(wall)L.push('tường: '+order(wall));
  if(!out)L.push('trần: '+(rev?'đèn tròn':'đèn dài'));
  const base=KHO[id],kind=out?(rev||n===2?'gạch':'cỏ'):rows===bath||rev?'gạch':'gỗ';
  const D=taoCanh(key,{ten:(id==='phong_tro'?'Phòng trọ':base.ten)+' · '+name+' · '+(out?kind:tone),ngoai:out,buoi:base.buoi,tuong,san,kieu:kind,L},{goc:id});
  const build=D.dung;
  D.dung=function(mesh,b){
   build.call(this,mesh,b);
   if(rows===school&&n%5===0){
    const g=this.ve_;
    if(g){
     g.save();g.fillStyle=rev?'#274368':'#235748';g.fillRect(0,1500,1500,500);
     g.textAlign='center';g.textBaseline='middle';g.font='800 118px T';
     g.fillStyle='#fff2bc';g.fillText('THPT Lốp Trưởng',750,1590,1390);
     g.fillRect(200,1670,1100,6);g.restore();
    }
    mesh.hop(-1.85,1.19,4.79,1.85,2.5,4.84,'#a37648',3);
    bien(mesh,-1.8,1.24,4.78,1.8,2.45,uv(0,1500,1500,500),0);
   }
   this.ve_=null;
   if(out){
    // School wing behind the courtyard, with a roof, windows and balcony rails.
    const z=rev?11.5:9.2;
    mesh.hop(-10,0,z,10,6,z+2,tuong);
    for(let floor=0;floor<2;floor++){
     const y=floor*3;
     for(let x=-9;x<=9;x+=2){
      mesh.hop(x-.72,y+.75,z-.06,x+.72,y+2.4,z,'#6aabbf');
      mesh.hop(x-.035,y+.75,z-.12,x+.035,y+2.4,z,'#ffffff');
      mesh.hop(x+.88,y,z-.86,x+1,y+3,z-.7,'#fff5e0');
      if(floor)for(let j=0;j<6;j++)mesh.hop(x-1+j/3,y,z-.9,x-.97+j/3,y+.81,z-.86,accent);
     }
     mesh.hop(-10,y+2.84,z-1,10,y+3,z,accent);
    }
    mesh.hop(-10,3.8,z-.92,10,3.88,z-.82,accent);
   }
   if(rows===bath){
    const gap=rev?.32:.48;
    for(let y=gap;y<3;y+=gap)mesh.hop(-2.7,y,4.981,2.7,y+.009,4.984,accent);
    for(let x=-2.7+gap;x<2.7;x+=gap)mesh.hop(x,0,4.981,x+.009,3,4.984,accent);
   }
   if(rows===school&&n%5===2){
    for(const x of [-1.3,0,1.3]){
     mesh.hop(x-.64,1.09,4.76,x+.64,2.6,4.81,'#edffff');
     mesh.hop(x-.58,1.14,4.74,x+.58,2.54,4.76,'#9cdbfa',6);
     mesh.hop(x-.58,1.94,4.71,x+.58,1.99,4.74,'#ffffff');
    }
    for(const x of [-2.04,1.56])mesh.vai(x,x+.48,.94,2.64,4.67,.03,3,accent);
   }
   if(rows===school){
    for(const x of [-1.82,1.82]){
     const z=rev?3.45:3.85;
     ban(mesh,x,z,.86,.46,.6,'#dda05d');ghe(mesh,x,z-.42,{tua:-1,c:accent,m:0,h:.35,w:.38});
    }
   }
  };
  return key;
 }
 return (kb,index)=>{
  if(!Number.isInteger(index)||index<0||index>9)return;
  for(const c of kb.canh){
   if(c.dat||c.hai)continue;
   const d=KHO[c.id];
   if(!c.angle45&&(themes[c.id]||d?.thpt||c.id==='cong_truong')){
    c.angle45=1+((index+(d.angle45||1)-1)%6);
   }
   if(themes[c.id])c.id=make(c.id,index);
  }
 };
})();

function docKB(s,o={}){
 const set44=s.match(/^#SET44 ([0-9])[ \t]*\r?$/m);

 let hints3,cut42,look43,ward46;
 s=s.replace(/^#WARD46 (\d{1,2})[ \t]*\r?$/m,(_,key)=>{ward46=Number(key);return ''});
 // A film owns its casting key. Shot retries and scene changes never reroll it.
 s=s.replace(/^#LOOK43 (\d{1,8})[ \t]*\r?$/m,(_,key)=>{look43=Number(key);return ''});
 s=s.replace(/^#CUT42 (\d{1,8}) ([012]) (\[.*\])\r?$/m,(_,seed,level,json)=>{
  const hints=JSON.parse(json);
  if(!Array.isArray(hints)||hints.some(h=>!Array.isArray(h)||typeof h[0]!=='string'||!Number.isInteger(h[1])))throw Error('Kế hoạch V4.2 không hợp lệ');
  cut42={seed:+seed,level:+level,hints};return '';
 });
 s=s.replace(/^#V3 (\[[0-9a-z",\[\] ]*\])\r?$/gm,(_,raw)=>{try{const a=JSON.parse(raw);if(Array.isArray(a))hints3=a}catch{}return ''});
 const seed23=s.match(Cast23.tag)?.[1],desc23=new Map();
 if(seed23)s=s.replace(Cast23.tag,'');
 s=s.normalize('NFC').replace(/^([^:\n]{1,60}:)(.+)$/gm,(_,label,body)=>label+body.replace(/\*\*([^*]+)\*\*/g,'*$1*')).replace(/`{3}\w*|`|\*\*|__/g,'').replace(/[“”]/g,'"');const V_=docVe(s),kb={ward46,look43,cut42,hints3,style:o.style||'classic',thieu:[],tuVe:V_.ten,ten:'',kieu:null,khung:[],nhac:'tram_lang',nguon:'',canh:[],loi:[],bao:[],bai:'',vai:{},doan:0};
 s=V_.con;kb.bao.push(...V_.loi);const bd=s.search(/^\s*BÀI ĐĂNG\s*:/im);if(bd>=0){kb.bai=s.slice(bd).replace(/^\s*BÀI ĐĂNG\s*:\s*/i,'').trim();s=s.slice(0,bd);}
 const coCanh=/^\s*CẢNH\s*(\d+)?\s*[:.]/im.test(s);if(!coCanh)s=tuChia(s,kb);
 const vai=kb.vai,giong={};let c=null,cho=null,ke=null,gKe=o.giongKe||null,n=0;const bao=(x)=>kb.bao.push(`Dòng ${n+1}: ${x}`);
 const giongCua=t=>{if(giong[t])return giong[t];const v=VAI[vai[t]],g=v.giong,da=new Set(Object.values(giong));return giong[t]=da.has(g)?(v.nu?G_NU:G_NAM).find(x=>!da.has(x))||g:g;};
 const THAY=[['nam','ban_nam','ban_nam2','tong_tai','tu_van'],['nu','ban_nu','ban_nu2','y_ta','co_giao'],['bo','chu_hang_xom','thay_giao'],['me','co_hang_xom','ba_chu'],['trai_ngheo','hoang_tu','linh'],['co_tam','co_cam','cong_chua']],doiKieu=(m,t)=>{const da=Object.entries(vai).filter(([k])=>k!==t).map(x=>x[1]);if(!da.includes(m))return m;const L=THAY.find(L=>L.includes(m));return L&&L.find(x=>!da.includes(x))||m;};
 const thieu=(loai,ten)=>{ten=ten.normalize('NFC').toLowerCase().trim();const bu=loai==='canh'?(/đêm|tối/.test(ten)?'đêm':/chiều|hoàng hôn/.test(ten)?'chiều':'sáng'):'';ten=ten.replace(/[,.]?\s*(ban )?(sáng|trưa|chiều|tối|đêm|đêm mưa|ban ngày|hoàng hôn)(?=$|,).*$/,'').replace(/[(),"]/g,' ').replace(/\s+/g,' ').trim().slice(0,40);if(ten.length>1&&!kb.thieu.some(x=>x.ten===ten&&x.loai===loai))kb.thieu.push({loai,ten,bu});},gan=(o,g)=>{for(const k of['do','doc','kinh','non'])if(g[k]!==undefined)o[k]=g[k];(g.thieu||[]).forEach(t=>thieu('do',t));return o;};
 const lay=t=>{t=t.replace(/[“”"]/g,'').trim();const k=Object.keys(vai).find(x=>bo(x)===bo(t));if(k)return k;let m=timVai(t);const Ng=timNghe(t);if(Ng&&(!m||Ng.d>=Math.max(0,...VAI[m].goi.filter(x=>coTu(bo(t),x)).map(x=>x.length)))){vai[t]=ghepVai(t,t).id;return t;}if(!m&&seed23&&t.length<=40){thieu('nguoi',t);m='ban_nam'}if(!m){bao(`chưa biết "${t}" là ai, tạm dùng Bạn nam. Thêm dòng VAI: ${t} = kiểu nhân vật`);m='ban_nam';}vai[t]=doiKieu(m,t);return t;};
 const tach=t=>t.split(/;|,(?![^(]*\))/).map(p=>p.match(/^\s*([^(]+?)\s*(?:\((.*)\))?\s*$/)).filter(Boolean).map(z=>{const g=docNgoac(z[2]);if(g.la.length)bao(`chưa có cử chỉ "${g.la.join(', ')}", bỏ qua`);return gan({ten:lay(z[1]),e:g.e,cu:g.cu},g);});
 const canh=()=>{if(!c){c={id:o.kieu==='cotich'?'lang_da':'phong_tro',ds:[],muc:[]};c.b=KHO[c.id].buoi[0];kb.canh.push(c);}return c;},them=x=>canh().muc.push(x);
 const noi=(x,l)=>{
  const clean=l.replace(/\[?\bsp_[a-z0-9]+(?:_\d+)?\]?/gi,'').replace(/[ \t]{2,}/g,' ').trim();
  if(clean!==l.trim() && /sp_/i.test(l))bao('Đã bỏ mã ảnh khỏi lời thoại. Gắn ảnh ở dòng CẬN riêng.');
  if(!clean)return;
  l=clean.replace(/^"(.*)"$/,'$1').trim();if(l.split(/\s+/).length>34)bao('câu dài quá, nên tách làm hai');x.i=kb.loi.length;const hien=l.replace(/\*/g,'');kb.loi.push({ai:x.ai||'ke',ke:x.k==='ke'?1:0,loi:docThuongHieu(hien).replace(/…|\.\.\./g,',').replace(/^\s*,/,'').trim(),hien});x.hien=hien;x.nhan=nhanTu(l);them(x);};
 const D=s.split(/\r?\n/);for(n=0;n<D.length;n++){let l=D[n].trim().replace(/^(?:[-•–]\s+|\d+[.)]\s+)/,''),m;if(!l||l.startsWith('#')||/^[-=_*]{3,}$/.test(l))continue;
  if(m=l.match(/^TÊN(?: PHIM)?\s*:\s*(.+)/i))kb.ten=m[1].trim();
  else if(m=l.match(/^KIỂU\s*:\s*(.+)/i)){if(/người/i.test(m[1])&&/một|1/i.test(m[1]))kb.kieu='ke';}
  else if(m=l.match(/^KHUNG\s*:\s*(.+)/i))kb.khung=m[1].split('|').map(x=>x.trim()).filter(Boolean).slice(0,2);
  else if(m=l.match(/^NHẠC\s*:\s*(.+)/i)){const x=bo(m[1]);kb.nhac=/tươi|vui|sáng/.test(x)?'tuoi_sang':/nhẹ/.test(x)?'nhe_nhang':/trầm|buồn|kịch/.test(x)?'tram_lang':/^[a-z0-9_]+$/.test(x)?x:'tram_lang';}
  else if(m=l.match(/^NGUỒN\s*:\s*(.+)/i))kb.nguon=m[1].trim();
  else if(m=l.match(/^VAI\s*:\s*(.+)/i))m[1].split(/;/).forEach(p=>{const[a,b=a]=p.split('=').map(x=>x.trim());if(!a)return;desc23.set(bo(a),b);const clean=b.replace(/\[(?:mẫu|đồ) \d+\]/gi,'').trim(),g=clean.match(/giọng\s+([^,]+)/i),gv=ghepVai(clean,a),v=gv.id;if(gv.thieu)thieu('nguoi',gv.thieu);vai[a]=(VAI[v]||{}).tu?v:doiKieu(v,a);if(g)giong[a]=g[1].trim();if(c)c.doi=1;});
  else if(m=l.match(/^NGƯỜI KỂ\s*:\s*(.+)/i)){const g=m[1].match(/giọng\s+([^,)]+)/i);if(g)gKe=g[1].trim();const t=m[1].replace(/,?\s*\(?giọng.*/i,'').trim();if(t&&!/^(lời dẫn|dẫn chuyện)$/i.test(t))ke=t;}
  else if(m=l.match(/^CẢNH\s*(?:\d+)?\s*[:.]\s*(.+)/i)){const[noi_,nguoi]=m[1].split('|');let q=timNoi(noi_.split('+')[0]);if(!q){q={id:c?c.id:o.kieu==='cotich'?'lang_da':'phong_tro'};bao(`chưa có cảnh "${noi_.trim()}", tạm dùng ${KHO[q.id].ten}`);thieu('canh',noi_.split('+')[0]);}else if(q.gan)thieu('canh',noi_.split('+')[0]),bao(`chưa có cảnh "${q.gan}", tạm dùng cảnh gần giống: ${KHO[q.id].ten}`);
   const cam45=noi_.match(/\[góc máy:\s*([^\]]+)\]/i);
   const angle45=cam45?School45.angles.findIndex(v=>bo(v)===bo(cam45[1])):0;
   c={id:q.id,angle45:Math.max(0,angle45),rain:rain232(noi_,true),b:timBuoi(noi_,q.id),ds:[],muc:[],hai:/\+/.test(noi_)?timNoi(noi_.split('+')[1]):null};kb.canh.push(c);cho=null;if(nguoi)tach(nguoi).forEach(p=>{c.ds.push(p.ten);if(p.e||p.cu.length||p.do||p.kinh)c.muc.push({k:'lam',...p});});}
  else if(m=l.match(/^CÓ\s*:\s*(.+)/i))tach(m[1]).forEach(p=>{canh().ds.push(p.ten);if(p.e||p.cu.length)c.muc.push({k:'lam',...p});});
  else if(m=l.match(/^(VÀO|RA)\s*:\s*(.+)/i))tach(m[2]).forEach(p=>them({k:bo(m[1])==='ra'?'ra':'vao',...p}));
  else if(/^CHỮ BÌA\s*:/i.test(l))continue;
  else if(m=l.match(/^ĐẾM\s*:\s*(.*)$/i)){
   if(/^[1-9]$/.test(m[1]))them({k:'demSo',n:Number(m[1])});else bao('ĐẾM cần một số từ 1 đến 9');
  }
  else if(m=l.match(/^CẬN\s*:\s*(.*)$/i)){
   const tag=m[1].match(/\[(sp_[a-f0-9]{20})_(\d{1,3})\]$/);
   const label=m[1].replace(/\s*\[sp_.*$/i,'').trim();
   const id=tag?.[1]||(/^tuýp gel tẩy tế bào chết$/i.test(label)?gelMacDinh:null);
   if(id)them({k:'sanPham',sp:{id,label,size:tag?Math.max(60,Math.min(115,+tag[2])):100}});
   else if(DO_VAT.ma(label))them({k:'hinhCan',hinh:DO_VAT.ma(label)});
   else {
    (kb.thieuAnh??=[]).push(label||'Chưa đặt tên');
    bao('Chọn ảnh cho dòng CẬN trong mục Ảnh sản phẩm: '+label);
   }
  }
  else if(m=l.match(/^(?:CHỮ|DẤU)\s*:\s*(.+)/i))them({k:'chu',s:m[1]});else if(m=l.match(/^XOÁY\s*:\s*(.+)/i))them({k:'xoay',s:m[1]});
  else if(m=l.match(/^KẾT\s*:\s*(.+)/i))them({k:'ket',s:m[1].split('|').map(x=>x.trim()).filter(Boolean)});
  else if(m=l.match(/^NGHĨ\s*(?:\(([^)]*)\))?\s*:\s*(.+)/i))them({k:'nghi',ten:m[1]?lay(m[1]):null,s:m[2]});
  else if(m=l.match(/^BẢNG\s*:\s*([^|]+)(?:\|\s*(?:ghi chú\s*:)?\s*(.+))?/i)){cho={k:'bang',ten:m[1].trim(),ghi:(m[2]||'').trim(),hang:[]};them(cho);}
  else if((m=l.match(/^\+\s*(.+?)\s*=\s*(.+)$/))&&cho){cho.hang.push([m[1],m[2]]);them({k:'hang',b:cho,j:cho.hang.length-1});}
  else if(m=l.match(/^DIỄN\s*:\s*(.+)$/i)){
   const hien=m[1].trim();
   if(kb.style==='classic')bao('Chọn V2.2 để dùng DIỄN');
   else them({k:'ke',silent213:true,hien,nhan:[]});
  }
  else if(m=l.match(/^KỂ\s*(?:\(([^)]*)\))?\s*:\s*([^|]+?)\s*(?:\|\s*(.+))?$/i)){const x={k:'ke'},h=m[3]||'';let z;if(m[1])x.ai=lay(m[1]);
   if(z=h.match(/^HÌNH\s*:\s*([^(]+?)\s*(?:\((.+)\))?$/i)){x.hinh=timDo(z[1],0)&&!DO_VAT.ten.includes(bo(z[1]))?null:DO_VAT.ma(z[1]);x.chu=z[2]||'';if(!x.hinh&&(x.vat=timDo(z[1])))x.hinh='3d';if(!x.hinh){thieu('do',z[1]);bao(`chưa có đồ vật "${z[1].trim()}", thay bằng cảnh thường`);}}
   else if(z=h.match(/^XOÁY\s*:\s*(.+)$/i))x.xoay=z[1];else if(z=h.match(/^NỔI BẬT\s*:\s*(.+)$/i)){x.nguoi=tach(z[1]).slice(0,1);x.tia=1;}
   else if(z=h.match(/^VÀO\s*:\s*(.+)$/i)){x.nguoi=tach(z[1]);x.vao=1;}else if(z=h.match(/^\*?\s*(.+?)\s+tát\s+(.+)$/i)){x.nguoi=[...tach(z[1]),...tach(z[2])];x.nguoi[0].cu=['tát'];x.nguoi[1].e='ngac';}
   else if(h)x.nguoi=tach(h);if(x.nguoi&&x.nguoi.length>3){bao('chỉ nên tối đa 3 người trong một hình');x.nguoi.length=3;}noi(x,m[2]);}
  else if(m=l.match(/^\*\s*(.+?)\s+tát\s+(.+)$/i)){them({k:'lam',ten:lay(m[1]),cu:['tát'],e:'gian'});them({k:'lam',ten:lay(m[2]),cu:[],e:'ngac',cung:1});}
  else if(m=l.match(/^\[\s*([^:\]]+?)\s*:\s*([^\]]+)\]$/)){const g=docNgoac(m[2]);if(g.la.length)bao(`chưa có cử chỉ "${g.la.join(', ')}", bỏ qua`);them(gan({k:'lam',ten:lay(m[1]),e:g.e,cu:g.cu},g));}
  else if(m=l.match(/^ĐẶT\s*:\s*(.+)/i))m[1].split(/[;,]/).forEach(t=>{t=t.trim();if(!t)return;const id=timDo(t);if(id)(canh().dat=c.dat||[]).push(id);else{thieu('do',t);bao(`chưa có đồ "${t}"`);}});
  else if(m=l.match(/^([^:("]{1,30}?)\s*(?:\(([^)]*)\))?\s*:\s*(.+)$/)){const g=docNgoac(m[2]);if(g.la.length)bao(`chưa hiểu "${g.la.join(', ')}", bỏ qua`);noi(gan({k:'noi',ai:lay(m[1]),e:g.e,cu:g.cu},g),m[3]);}
  else if(m=l.match(/^([^:(]{1,30}?)\s*\(([^)]*)\)$/)){const g=docNgoac(m[2]);them(gan({k:'lam',ten:lay(m[1]),e:g.e,cu:g.cu},g));}
  else noi({k:'ke'},l);}
 // ai kể
 const coThoai=kb.canh.some(c=>c.muc.some(x=>x.k==='noi'));if(!kb.kieu)kb.kieu=coThoai?'thoai':'ke';const toi=kb.loi.some(l=>l.ke&&/(^|\s)(tôi|mình|tớ)(\s|,|$)/i.test(l.loi));
 if(ke)ke=lay(ke);else if(toi)ke=Object.keys(vai).find(k=>/^(tôi|mình)$/i.test(k))||(Object.keys(vai)[0]||(vai['Tôi']='nam','Tôi'));kb.ke=ke;if(gKe===null)gKe=ke?giongCua(ke):o.kieu==='cotich'?'Thiền Tâm Đức':'Minh Đức';
 for(const c of kb.canh)for(const x of c.muc)if(x.i!==undefined){const L=kb.loi[x.i];L.giong=x.k==='ke'?(x.ai?giongCua(x.ai):gKe):giongCua(x.ai);}
 for(const c of kb.canh){const d=new Set(c.ds);for(const x of c.muc){for(const a of[x.k==='noi'?x.ai:null,x.k==='bang'?null:x.ten,...(x.nguoi||[]).map(p=>p.ten)])if(a)d.add(a);}if(!d.size&&ke)d.add(ke);if(!d.size&&Object.keys(vai).length)d.add(Object.keys(vai)[0]);c.ds=[...d];if(c.ds.length>4)kb.bao.push(`Cảnh "${KHO[c.id].ten}" có ${c.ds.length} người, nên tối đa 3`);}
 kb.canh=kb.canh.filter(c=>c.muc.length);if(kb.doan)kb.canh=kb.canh.reduce((R,c)=>{const q=R[R.length-1];if(q&&q.id===c.id&&q.b===c.b){q.muc.push(...c.muc);q.ds=[...new Set([...q.ds,...c.ds])];}else R.push(c);return R;},[]);if(seed23)Cast23.apply(kb,+seed23,desc23);Closet46.apply(kb,desc23);const kiem={};for(const[a,v]of Object.entries(vai)){if(kiem[v])kb.bao.push(`${a} và ${kiem[v]} cùng một kiểu nhân vật nên trông giống hệt nhau`);kiem[v]=a;}
 for(const c of kb.canh)if(c.dat)c.id=canhCoDo(c.id,c.dat);tachDauDay(kb);if(set44)Set44(kb,+set44[1]);if(!kb.ten)kb.ten=(kb.loi[0]?kb.loi[0].hien.split(/\s+/).slice(0,8).join(' '):'Phim');kb.bao=[...new Set(kb.bao)];return kb;}

// Gọi điện: người ở đầu dây bên kia phải ở nơi của họ, không đứng chung phòng với người gọi.
const NHA={me:'nha_que_trong',bo:'nha_que_trong',ba:'nha_que_trong',ong:'nha_que_trong',me_ngheo:'nha_que_trong',ba_chu:'nha_ba_chu',chu_quan:'quan_mi',co_giao:'van_phong',thay_giao:'van_phong',tu_van:'van_phong',bac_si:'van_phong',tong_tai:'van_phong'};
function canhCoDo(id,dat){const G=KHO[id],ma='tu_dat_'+id+'_'+dat.join('_');if(KHO[ma])return ma;KHO[ma]={...G,tu:1,goc:G.goc||id,luoi:null,anh(g,b){G.anh&&G.anh(g,b);},dung(L,b){let M=L;if(G.luoi){const q=G.luoi();for(let i=0;i<q.v.length;i++)L.v.push(q.v[i]);L.b.push(...q.b);L.s.push(...q.s);}else G.dung(L,b);const[,X,Z]=G.thu||[0,0,3];dat.slice(0,4).forEach((d,i)=>{let best=[1e9,0,0];for(const x of i%2?[1.05,1.35,-1.05,-1.35,.7,-.7]:[-1.05,-1.35,1.05,1.35,-.7,.7])for(const z of[Z+.75,Z+.45,Z+1.1]){let p=Math.abs(x-(i%2?1.05:-1.05))*.6+Math.abs(z-Z-.75);for(const[a,e]of L.b)if(e[1]>.12&&a[1]<1.4&&x>a[0]-.35&&x<e[0]+.35&&z>a[2]-.3&&z<e[2]+.3)p+=5;if(p<best[0])best=[p,x,z];}
  const[,x,z]=best,P=new Luoi(),D=VAT[d],up=D.cam==='dat'||D.cam==='keo'?0:D.cam==='xach'?.45:.10,q=x>0?.35:-.35,c=Math.cos(q),s_=Math.sin(q),k=D.co||1;D.ve(P,()=>[0,0,.001,.001]);for(let i=0;i<P.v.length;i+=12){const[a,e,f]=P.v.slice(i,i+3),[m,n,o]=P.v.slice(i+3,i+6);P.v[i]=x+(a*c+f*s_)*k;P.v[i+1]=e*k+up;P.v[i+2]=z+(-a*s_+f*c)*k;P.v[i+3]=m*c+o*s_;P.v[i+5]=-m*s_+o*c;}for(let i=0;i<P.v.length;i++)L.v.push(P.v[i]);L.b.unshift([[x-.4*k,0,z-.28],[x+.4*k,.8,z+.28]]);});}};return ma;}
const gocCanh=id=>(KHO[id]||{}).goc||id;
const DTHOAI=p=>p.cu&&p.cu.some(k=>k==='gọi điện'||k==='xem điện thoại');
function tachDauDay(kb){if(kb.kieu!=='ke')return;const xa=(p,c)=>{const n=NHA[vaiGoc(kb.vai[p.ten])];return n&&p.ten!==kb.ke&&n!==c.id&&!(n==='nha_que_trong'&&c.id==='san_nha_que')?n:null;},co=kb.canh.some(c=>c.muc.some(x=>(x.nguoi||[]).some(DTHOAI)||/gọi điện|điện thoại|nhắn tin|cuộc gọi|đầu dây|gọi video/i.test(x.hien||'')));if(!co)return;const R=[];
 for(const c of kb.canh){const gap=new Set();for(const x of c.muc)if(x.nguoi&&x.nguoi.length>1&&!x.nguoi.some(DTHOAI))x.nguoi.forEach(p=>gap.add(p.ten)); // đã đứng cùng nhau ngoài đời trong cảnh này
  const goi=new Set();for(const x of c.muc)for(const p of x.nguoi||[])if(DTHOAI(p)&&xa(p,c)&&!gap.has(p.ten))goi.add(p.ten);const rieng=/^(phong_tro|phong_giat|lop_hoc|may_bay|xuong)$/.test(c.id);
  let q=null;const mo=(id,b,m)=>{if(!q||q.id!==id){q={...c,id,b,muc:[],ds:[],noi:m};R.push(q);}return q;};
  for(const x of c.muc){let n=null;if(x.nguoi&&x.nguoi.length){const X=x.nguoi.filter(p=>goi.has(p.ten)||rieng&&x.nguoi.length===1&&xa(p,c)&&!gap.has(p.ten)),G=x.nguoi.filter(p=>!X.includes(p));if(X.length){const noiX=X.some(p=>p.cu.includes('nói')),noiG=G.some(p=>p.cu.includes('nói'));if(!G.length||noiX&&!noiG){n=xa(X[0],c);x.nguoi=X;for(const p of X)if(!DTHOAI(p))p.cu=['gọi điện',...p.cu.filter(k=>k==='nói')];}else x.nguoi=G;}}
   const Q=n?mo(n,KHO[n].buoi[0],1):mo(c.id,c.b,R.length&&q?1:0);Q.muc.push(x);if(!n&&!x.nguoi&&kb.style!=="classic")for(const name of c.ds)if(!Q.ds.includes(name))Q.ds.push(name);for(const p of x.nguoi||[])if(!Q.ds.includes(p.ten))Q.ds.push(p.ten);}
  for(const Q of R)if(!Q.ds.length&&kb.ke)Q.ds.push(kb.ke);}
 kb.canh=R;}

// Truyện viết thường (không có dòng CẢNH): tự chia câu, tự đoán nơi, người, cử chỉ
function tuChia(s,kb){kb.doan=1;const R=[],D=s.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);let dau=[];const cotich=/ngày xửa|ngày xưa có (?:một |hai )?(?:vị vua|ông vua|chàng|nàng|công chúa)|nhà vua|công chúa|ông bụt|tấm cám|thạch sanh|phú ông|hoàng tử/i.test(s);
 if(D.length>1&&!Cast23.infer(D[0])&&D[0].split(/\s+/).length<=12&&!/[.!?:"]$/.test(D[0])&&!LENH.test(D[0]))R.push('TÊN: '+D.shift());
 let noi_=null,cuoi_=null;const theo=t=>{const q=timNoi(t.replace(/^.*?:/,''))||null;let id=q&&!q.gan?q.id:!cotich?Cast23.infer(t):null;if(id&&cotich!==(KHO[id].kenh==='cotich')&&!(cotich&&id==='canh_dong')){const L=Object.entries(NOI_).filter(([k])=>(KHO[k].kenh==='cotich')===cotich).find(([,L])=>L.some(n=>n.length>2&&coTu(bo(t),n)));id=L?L[0]:null;}const dem=/đêm|khuya|tối hôm/i.test(t)?', đêm':/chiều/i.test(t)?', chiều':/sáng/i.test(t)?', sáng':'';if(!noi_&&!id)id=cotich?'lang_da':'phong_tro';if(id&&id!==noi_){noi_=id;R.push(`CẢNH: ${id==='phong_tro'?'phòng trọ':NOI_[id][0]}${dem}`);}};
 for(const l of D){if(LENH.test(l)){
  if(/^KỂ\s*:/i.test(l)&&!cotich){
   const [line,who]=l.split('|'),place=timNoi(line)||Cast23.infer(line);
   if(place||!noi_)theo(line);
   const actor=line.match(/(?:^|[ :])(bà|ông|mẹ|bố)(?: tôi| mình| ngoại| nội)(?=\s|,|[.!?])/i);
   R.push(!who&&actor?l+' | '+actor[1]:l);continue;
  }(noi_||/^(TÊN|KIỂU|VAI|NHẠC|KHUNG|NGƯỜI KỂ)/i.test(l)?R:R).push(l);continue;}
  const m=l.match(/^([^:"]{1,24}?)\s*(\([^)]*\))?\s*:\s*(.+)$/);if(m&&m[1].split(/\s+/).length<=4&&(timVai(m[1])||/^\p{Lu}/u.test(m[1]))&&!/(nói|hỏi|bảo|rằng)$/i.test(m[1])){theo(m[3]);R.push(l);continue;}
  for(let c of l.match(/[^.!?…]+[.!?…]*["”]?/g)||[l]){c=c.trim();if(c.length<2)continue;const P=[];const w=c.split(/\s+/).length;if(w>22){let q='';for(const x of c.split(/(?<=[,;:])\s+/)){if(q&&(q+' '+x).split(/\s+/).length>18){P.push(q);q=x;}else q=q?q+' '+x:x;}P.push(q);}else P.push(c);
   for(const x of P){theo(x);
   const family=x.match(/(?:^| )(bà|ông|mẹ|bố) (?:tôi|mình|ngoại|nội)(?=\s|,|[.!?])/i);
   if(!cotich&&family&&!/điện thoại|gọi điện|nhắn tin/i.test(x)){
    cuoi_=family[1][0].toUpperCase()+family[1].slice(1).toLowerCase();
    R.push('KỂ: '+x.replace(/\|/g,',')+' | '+cuoi_);continue;
   }
   const ng=[];if(cotich||/mẹ|bố|chủ|thầy|cô|bà|bác sĩ|tư vấn/i.test(x))for(const[id,v]of Object.entries(VAI)){if(!v.goi)continue;const g=v.goi.find(g=>(g.length>2||g==='mẹ'||g==='bố')&&coTu(bo(x),g));if(g&&!ng.some(y=>y[1]===id)&&(cotich?/trai_ngheo|co_|di_ghe|but|vua|hoang|cong_chua|linh|phu_ong|me_ngheo|yeu/.test(id):/^(me|bo|chu_quan|ba_chu|co_giao|thay_giao|tu_van|bac_si)$/.test(id)))ng.push([g[0].toUpperCase()+g.slice(1),id]);}
    const toi=/(^|\s)(tôi|mình)(\s|,|\.|$)/i.test(x);let h=ng.slice(0,2).map(y=>y[0]);const que=/^(san_nha_que|nha_que_trong|canh_dong|lang_da)$/.test(noi_),nhaMe=!cotich&&h.some(a=>/^(Mẹ|Bố)$/.test(a));if(h.length)cuoi_=h[0];else if(!toi&&cuoi_&&/^(rồi |thế là |lúc ấy,? )?(ông|bà|anh|cô|chú|thầy|mẹ)(\s)/i.test(x))h=[cuoi_];if(nhaMe&&!que){const chu_=/^(rồi |đúng lúc đó,? |lúc ấy,? |hôm ấy,? |thế là )?(mẹ|bố)\s/i.test(x);h=h.filter(a=>!/^(Mẹ|Bố)$/.test(a));if(chu_){const a=/^.{0,16}bố/i.test(x)?'Bố':'Mẹ';R.push('CẢNH: trong nhà quê','KỂ: '+x.replace(/\|/g,',')+` | ${a} (gọi điện${/hỏi|nói|bảo|dặn/i.test(x)?', nói':''})`,`CẢNH: ${noi_==='phong_tro'?'phòng trọ':NOI_[noi_][0]}`);continue;}}if(toi)h=['Tôi',...h.filter(a=>a!=='Tôi')].slice(0,2);R.push('KỂ: '+x.replace(/\|/g,',')+(h.length?' | '+h.join('; '):''));}}}
 return R.join('\n');}

// ---------- ĐẠO DIỄN ----------
let KB_,TL_,ENV_=[];const ENVs=t=>{const i=t*60,a=i|0;return tr(ENV_[a]||0,ENV_[a+1]||0,i-a);};
const RONG=1080;
// tìm chỗ đứng trống trong cảnh
function choDung(S,n){const thu=S.thu||[0,0,3],[,X,Z]=thu,V=(S.vat||[]).filter(([a,b])=>b[1]>.12&&a[1]<1.5&&(b[0]-a[0])<5),cz=(S.cam&&S.cam.z)??-1,f=(S.cam&&S.cam.f)||1330;const dung_=(x,z,r=.24)=>{let p=0;for(const[a,b]of V){const dx=Math.max(a[0]-x,0,x-b[0]),dz=Math.max(a[2]-z,0,z-b[2]),q=Math.hypot(dx,dz);if(q<r)p+=6+(r-q)*20;}for(const[a,b]of V)if(b[1]>.75&&b[2]<z&&a[2]>cz+.5){const k=(z-cz)/((a[2]+b[2])/2-cz),l=cz===0?0:0,x0=a[0]*k,x1=b[0]*k;if(x>x0-.12&&x<x1+.12)p+=5;}return p;};
 const kc=n===1?0:n===2?1.02:n===3?.86:.74;let best=null;for(let cx=-1;cx<=1.01;cx+=.1)for(let dz=-.5;dz<=.51;dz+=.1){const P=[];let c=Math.abs(cx-(n===1?X:X*.4))*1.3+Math.abs(dz)*1.2;for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*kc,z0=Z+dz+(n>2&&i===1?.22:0);let b=null;for(const e of[0,.2,-.2,.4]){const q=dung_(x,z0+e)+Math.abs(e)*2;if(!b||q<b[0])b=[q,z0+e];}const ria=(b[1]-cz)*W/2/f*.98-.36;if(Math.abs(x)>ria)c+=(Math.abs(x)-ria)*14;c+=b[0];P.push({x,z:b[1]});}if(!best||c<best[0])best=[c,P];}
 // khoảng đi ngang được
 return best[1].map(p=>{const di_=s=>{let d=0;while(d<1.5&&dung_(p.x+s*(d+.1),p.z,.2)<.5)d+=.1;return p.x+s*d;};const ria=(p.z-cz)*W/2/f*.9-.30;const trai=di_(-1),phai=di_(1);return{...p,trai,phai,tr:Math.min(p.x,Math.max(-ria,trai)),ph:Math.max(p.x,Math.min(ria,phai))};});}
const CANH_={};function layCanh(id,b){const k=id+':'+b;if(CANH_[k]){CANH_[k].dung_=performance.now();return CANH_[k];}const L=Object.entries(CANH_);if(L.length>=3){const[x,S]=L.sort((a,b)=>a[1].dung_-b[1].dung_)[0],g=S.P.g;for(const q of[S.P.tC,S.P.tN,S.P.tA])g.deleteTexture(q);g.deleteFramebuffer(S.P.fb);g.deleteVertexArray(S.P.vao);g.deleteProgram(S.P.p);g.deleteProgram(S.P.e);delete CANH_[x];}const S=moCanh(id,b);S.dung_=performance.now();return CANH_[k]=S;}
const hopCanh={};function choCua(id,n){const k=id+n;if(hopCanh[k])return hopCanh[k];const D=KHO[id];let L;if(D.luoi)L=D.luoi();else{L=new Luoi();if(!L_||!L_.hoa){L_=L_||{};L_.hoa=L_.hoa||(R=>[...Array(34)].map(()=>[R(),R(),R(),R()]))(sr(77));}D.dung(L,D.buoi[0]);}return hopCanh[k]=choDung({...D,vat:L.b},n);}
// Chỉ đánh dấu trong phụ đề, giữ lời đọc và phân tích hành động ở dạng văn bản thuần.
function nhanTu(raw){
 const ranges=[];
 let plain='',pos=0;
 for(const hit of raw.matchAll(/\*([^*]+)\*/gu)){
  plain+=raw.slice(pos,hit.index).replace(/\*/g,'');
  ranges.push([plain.length,plain.length+hit[1].length]);plain+=hit[1];pos=hit.index+hit[0].length;
 }
 plain+=raw.slice(pos).replace(/\*/g,'');
 if(!ranges.length){
  const rx=/(?<![\p{L}\d])(?:tẩy tế bào chết|tẩy da chết|tế bào chết|người yêu cũ|người yêu|bạn thân|camera thường|kính hiển vi|đẹp trai|xinh gái|thô ráp|sần sùi|da mặt|mịn màng|rửa mặt|rửa sạch|chăm da|dưỡng ẩm|giỏ hàng|nỗi đau|thiệp cưới|chuyển phòng|bánh đa|bí mật|crush|tuýp gel|[0-9]+(?:[.,][0-9]+)*(?:\s*(?:triệu|nghìn|đồng|phút|ngày|tháng|năm|%))?)(?![\p{L}\d])/giu;
  const best=Array.from(plain.matchAll(rx)).sort((a,b)=>b[0].length-a[0].length)[0];
  if(best)ranges.push([best.index,best.index+best[0].length]);
 }
 const words=Array.from(plain.matchAll(/\S+/gu));
 return words.map(w=>ranges.some(([a,b])=>w.index<b&&w.index+w[0].length>a));
}
function chiaPhuDe(x){
 const words=x.hien.trim().split(/\s+/),mask=x.nhan||[];
 const lines=[];let line=[],size=0;
 for(let i=0;i<words.length;){
  let end=i+1;
  if(mask[i])while(end<words.length&&mask[end])end++;
  const len=words.slice(i,end).join(' ').length;
  if(line.length&&len<=23&&size+len+1>23){lines.push(line);line=[];size=0;}
  for(;i<end;i++){
   if(line.length&&size+words[i].length+1>23){lines.push(line);line=[];size=0;}
   size+=words[i].length+(line.length?1:0);line.push({text:words[i],key:!!mask[i]});
  }
 }
 if(line.length)lines.push(line);
 const groups=[];
 for(let i=0;i<lines.length;i+=2){
  const pair=lines.slice(i,i+2),tokens=pair.flat();
  if(!mask.some(Boolean)){
   const choices=tokens.filter(w=>!/^([“”"']?)(thì|nhưng|mình|tôi|anh|em|mày|tao|của|đấy|này|luôn|được|thôi|đang|không|những|cũng|chứ|trong|thế|rồi|vậy|một|nhé|nhỉ|đúng|chưa|phải|người|bạn)\p{P}*$/iu.test(w.text));
   const pick=choices.filter(w=>w.text.replace(/[^\p{L}]/gu,'').length>=3).pop();
   if(pick)pick.key=true;
  }
  if(x.k==='noi'){
   if(!i)tokens[0].text='“'+tokens[0].text;
   if(i+2>=lines.length)tokens[tokens.length-1].text+='”';
  }
  groups.push({lines:pair,s:pair.map(l=>l.map(w=>w.text).join(' ')).join('|')});
 }
 return groups;
}
function vePhuDe(g,p,t){
 g.save();g.globalAlpha=mem((t-p.t0+.05)/.1);
 g.textBaseline='middle';g.textAlign='left';g.lineJoin='round';g.strokeStyle='#130e21';
 const font=(em,q)=>(em?'900 ':'800 ')+(em?q*1.12:q)+'px T, DejaVu Sans, sans-serif';
 const q=70;
 const rows=p.lines.map(line=>{
  let width=0;
  const parts=line.map((w,i)=>{
   g.font=font(w.key,q);
   const a={...w,x:width};width+=g.measureText(w.text).width;
   if(i+1<line.length)width+=q*.27;
   return a;
  });
  return {parts,width};
 });
 const scale=Math.min(1,(W-140)/Math.max(...rows.map(r=>r.width),1));
 g.translate(W/2,H/3);g.scale(scale,scale);
 for(const [i,row] of rows.entries()){
  const y=(i-(rows.length-1)/2)*q*1.42;
  for(const stroke of [true,false])for(const w of row.parts){
   g.font=font(w.key,q);const x=w.x-row.width/2;
   if(stroke){g.lineWidth=q*.21;g.strokeText(w.text,x,y)}
   else{g.fillStyle=w.key?'#ffda32':'#ffffff';g.fillText(w.text,x,y)}
  }
 }
 g.restore();
}

// ai là người đeo kính trong câu kể: người được nhắc gần nhất trước chữ "đeo kính"
function aiDeo(s,T,ke){const f=x=>x.normalize('NFC').toLowerCase().replace(/[^\p{L}\d]+/gu,' ').trim(),m=(' '+f(s)).match(/^(.*?) (đeo|mang) (cặp )?kính( |$)/);if(!m)return null;let r=null,i=-1;for(const t of T)for(const q of t===ke?['tôi','mình',f(t)]:[f(t),f(t).split(' ')[0]]){const k=(m[1]+' ').lastIndexOf(' '+q+' ');if(k>i){i=k;r=t;}}return r;}
const LAY=x=>{const o={};for(const k of['do','doc','kinh','non'])if(x[k]!==undefined)o[k]=x[k];return o;};
// Room tone is silent unless the script calls for rain.
function rain232(raw,heading=false){
 const text=bo(raw||'');
 if(/(?:không|chẳng|chưa|hết|ngừng|tạnh|sắp|dự báo|nếu) (?:có |còn |trời |đổ |tiếng |đang )*mưa|mưa (?:đã |vừa )?(?:tạnh|ngừng|dứt)/u.test(text))return false;
 return /(?:trời (?:đang |đổ |bỗng )*mưa|tiếng mưa|mưa (?:rơi|rào|phùn|như trút|lộp độp|tầm tã)|ngoài trời (?:đang )?mưa)/u.test(text)
  ||(heading&&/(?:^|[ ,·])mưa(?=$|[ ,·])/u.test(text));
}
function dungKB(kb,dai){KB_=kb;const kinh={},non={};const lines15=[],tl={canh:[],shots:[],noi:[],am:[],phude:[],nguoi:[]};let t=0;const am=(t,ten,to=1)=>tl.am.push({t:Math.max(0,t),ten,to}),ke=kb.kieu==='ke';
 kb.canh.forEach((c,ci)=>{const t0=t,P={},D=KHO[c.id],nhom=ke?null:c.ds.slice(0,4),QUE=/^(me|bo|ba|ong|me_ngheo)$/,maXa=c.ds.find(a=>{const n=NHA[vaiGoc(kb.vai[a])];return n&&n!==c.id&&!QUE.test(vaiGoc(kb.vai[a]))&&c.muc.some(x=>(x.ten===a||x.ai===a)&&DTHOAI(x));}),goi=c.muc.some(x=>(x.cu||[]).includes('gọi điện')||(x.nguoi||[]).some(p=>p.cu.includes('gọi điện')))||c.muc.some(x=>x.hien&&/gọi điện|a ?lô|gọi video/i.test(x.hien)),coQ=c.ds.some(a=>QUE.test(vaiGoc(kb.vai[a]))),haiNoi=c.hai&&c.hai.id!==c.id?c.hai:goi&&coQ&&c.ds.some(a=>!QUE.test(vaiGoc(kb.vai[a])))&&!/que|dong|nha_tranh/.test(c.id)?{id:'nha_que_trong'}:!ke&&maXa&&c.ds.length>1?{id:NHA[vaiGoc(kb.vai[maXa])]}:null,benB=a=>!!haiNoi&&(c.hai&&c.hai.id!==c.id?(coQ?QUE.test(vaiGoc(kb.vai[a])):a!==c.ds[0]):maXa&&haiNoi.id!=='nha_que_trong'?a===maXa:QUE.test(vaiGoc(kb.vai[a])));const them=(a,x)=>P[a]=P[a]||{ten:a,vat:[],kinhT:[[-1,kinh[a]||0]],nonT:[[-1,non[a]||0]],ben:benB(a)?1:0,vai:kb.vai[a]||'nam',s:(a.length*7+a.charCodeAt(0)*3+ci)%19,ev:[],mat:[],hien:[],di:[],noi:[],...x};
  const xepNhom=L=>{if(haiNoi&&L.length>1&&L.some(a=>benB(a))&&L.some(a=>!benB(a))){xepNhom(L.filter(benB));xepNhom(L.filter(a=>!benB(a)));return;}const n=Math.min(4,L.length),Q=choCua(L.length&&benB(L[0])?haiNoi.id:c.id,n);L.slice(0,4).forEach((a,i)=>{them(a);P[a].cho={...Q[i]};});L.slice(0,4).forEach((a,i)=>{P[a].huong=n===1?((Q[i].x>0?1:-1)*.16):Q[i].x<Q.reduce((s,q)=>s+q.x,0)/n-.05?-.52:Q[i].x>Q.reduce((s,q)=>s+q.x,0)/n+.05?.52:0;});};
  const vaoSau=new Set(c.muc.filter(x=>x.k==='vao').map(x=>x.ten));if(!ke){xepNhom(nhom);nhom.forEach(a=>{if(!vaoSau.has(a))P[a].hien.push([t0,1e9]);});}
  const shot=(a,b,x)=>{const s={t0:a,t1:b,ci,...x};tl.shots.push(s);return s;},cu=(a,t,g,cat)=>{const p=P[a];if(!p)return;if(g.do!==undefined||cat)p.vat.push([t,g.do||null,g.doc,cat]);if(g.kinh)p.kinhT.push([t,kinh[a]=g.kinh]);if(g.non)p.nonT.push([t,non[a]=g.non]);if(g.cu&&g.cu.length||cat)p.ev.push({t,cu:g.cu||[],cat});if(g.e)p.mat.push([t,g.e]);};
  let dem=0,truoc='',cuoiKe=null;t+=.12;const co_=()=>Object.values(P).filter(p=>p.hien.some(([a,b])=>a<=t+.01&&b>t));
  const choThoai=(x,i)=>{for(let j=i+1;j<c.muc.length;j++){const y=c.muc[j];if(y.i!==undefined)return y;if(y.k==='ket'||y.k==='xoay'||y.k==='chu')return null;}return null;};
  if(ci&&!c.noi)am(t0-.05,'vut_nhe',.6);
  let bang=null,lam=[];
  c.muc.forEach((x,i)=>{const d=x.silent213?(/quay đầu|ngoảnh/.test(bo(x.hien))?1.85:1.14):x.i!==undefined?dai[x.i]:0,nghi=ke?.16:.24;
   if(x.k==='demSo'){shot(t,t+x.n*.8,{k:'demSo',n:x.n});t+=x.n*.8;return;}
   if(x.k==='sanPham'||x.k==='hinhCan'){
    if(c.muc[i+1]?.i===undefined){shot(t,t+2,x.sp?{k:'sanPham',sp:x.sp}:{k:'hinh',hinh:x.hinh});t+=2;}
    return;
   }
   if(x.k==='lam'){if(!ke){if(!P[x.ten]){them(x.ten);}cu(x.ten,t+(x.cung?.15:0),{...LAY(x),e:x.e,cu:x.cu});const y=choThoai(x,i),dv=(x.cu||[]).some(k=>k==='đi'||k==='chạy');if(dv){
    const p=P[x.ten],khac=co_().filter(a=>a!==p&&a.cho&&a.ben===p.ben);
    diThoai(p,t,x.cu.includes('chạy'),am,khac,i===0);
   }if((x.cu||[]).includes('ôm')&&P[x.ten].cho){const b=Object.values(P).find(p=>p.ten!==x.ten&&p.cho&&p.hien.length&&p.ben===P[x.ten].ben);if(b){const p=P[x.ten],s=p.cho.x<b.cho.x?-1:1;p.di.push({t,d:.9,x0:p.cho.x,x1:b.cho.x+s*.56});p.huong=s*1.15;b.huong=-s*.8;b.ev.push({t:t+.5,cu:['ôm']});}}if((x.cu||[]).includes('tát'))am(t+.2,'dau',1.2);if(!y||(x.cu||[]).includes('tát')){const e=x.cung?.9:1.3;shot(t,t+e,{k:(x.cu||[]).some(k=>['nhảy mừng','giơ tay','quỳ','đi','chạy'].includes(k))?'rong':'can',ai:[x.ten]});t+=e;}else if(c.muc[i-1]===undefined||c.muc[i-1].k!=='lam'){if(dv||(x.cu||[]).length&&i===0){shot(t,t+1.0,{k:'rong'});t+=1.0;dem++;}}}else lam.push(x);return;}
   if(x.k==='vao'){if(P[x.ten]){const p=P[x.ten],s=p.cho.x<0?-1:1;p.hien.push([t,1e9]);p.di.push({t,d:1.7,x0:p.cho.x+s*1.9,x1:p.cho.x});cu(x.ten,t+1.5,{...LAY(x),e:x.e,cu:x.cu});for(let k=0;k<4;k++)am(t+.2+k*.4,'buoc',.7);const e=choThoai(x,i)?1.5:1.9;shot(t,t+e,{k:'rong'});t+=e;dem++;}return;}
   if(x.k==='ra'){if(P[x.ten]){const p=P[x.ten],s=p.cho.x<0?-1:1;p.di.push({t,d:1.9,x0:p.cho.x,x1:p.cho.x+s*2.1});p.hien[p.hien.length-1][1]=t+1.9;shot(t,t+1.7,{k:'rong'});t+=1.7;}return;}
   if(x.k==='bang'){bang=x;x.t=t;am(t,'giay',1);return;}if(x.k==='hang'){x.b.hien=x.b.hien||[];x.b.hien[x.j]=t+.1;am(t+.1,'tach',.8);const y=c.muc[i+1];if(!y||y.i===undefined&&y.k!=='hang'){shot(t,t+1.1,{k:'bang',b:x.b});t+=1.1;}return;}
   if(x.k==='chu'||x.k==='nghi'){const L=x.k==='nghi'?`“${x.s}”`:x.s;if(bang){shot(t,t+1.5,{k:'bang',b:bang,dau:L});am(t,'dau',.8);t+=1.5;return;}shot(t,t+1.8,{k:x.ten&&P[x.ten]?'can':'rong',ai:x.ten?[x.ten]:undefined,chu:L});t+=1.8;return;}
   if(x.k==='xoay'){shot(t,t+1.5,{k:'xoay',chu:x.s});am(t,'vut',1);t+=1.5;return;}
   if(x.k==='ket'){shot(t,t+3.4,{k:'ket',s:x.s});am(t,'ting',.8);t+=3.4;return;}
   // câu có tiếng
   const v=t+(i===0||c.muc.slice(0,i).every(y=>y.i===undefined)?.22:.05),het=v+d+nghi,y0=t;if(!x.silent213)tl.noi.push({t:v,i:x.i});const dauCum=tl.phude.length,ph=x.silent213?[]:chiaPhuDe(x),tong=ph.reduce((a,p)=>a+p.s.length+4,0);let q=v;ph.forEach((p,k)=>{const e=k===ph.length-1?v+d+.12:q+d*(p.s.length+4)/tong;tl.phude.push({...p,t0:q-(k?0:.06),t1:e,noi:x.k==='noi'});q=e;});
   if(x.k==="ke"||x.k==="noi"){lines15.push({x,v,d,ci,cum:tl.phude.slice(dauCum)});for(const n of x.nguoi||[])n.cu15??=!!n.cu?.length;}
   const canTruoc=c.muc[i-1];
   if(canTruoc?.sp||canTruoc?.k==='hinhCan'){
    shot(y0,het,canTruoc.sp?{k:'sanPham',sp:canTruoc.sp}:{k:'hinh',hinh:canTruoc.hinh});
    t=het;return;
   }
   if(x.k==='noi'){if(!P[x.ai])them(x.ai);const p=P[x.ai];if(!p.cho)xepNhom([x.ai]);p.noi.push([v,v+d]);const e=x.e||doanE(x.hien),g=x.cu&&x.cu.length?x.cu:p.ev.length&&p.ev[p.ev.length-1].t>t-1.2&&p.ev[p.ev.length-1].cu.length?null:[doanC(x.hien)||'nói'].filter(k=>!['đi','chạy','ngồi','ăn','làm việc'].includes(k));
     cu(x.ai,v-.1,{...LAY(x),e:e||'n',cu:g||[]});if(g&&g[0]!=='nói'&&!['gọi điện','quỳ','ngồi','bê bát','ăn','xem điện thoại','khoanh tay'].includes(g[0])&&d>2.4)p.ev.push({t:v+1.9,cu:['nói']});
     const giu=['gọi điện','quỳ','ngồi','bê bát','ăn','xem điện thoại','làm việc','khoanh tay'];const hienTai=[...p.ev].reverse().find(q=>q.cu.length);if(!hienTai||!giu.includes(hienTai.cu[0]))p.ev.push({t:v+d+.15,cu:[]});
     const sl=co_().length;let k=sl>1?(dem===0?'rong':['nhom','can','trung','can'][dem%4]):['trung','can'][dem%2];if(['khoc','ngac','gian'].includes(e)&&dem>0)k='can';if(k==='can'&&truoc==='can'+x.ai)k='trung';truoc=k+x.ai;
     if(d>4.6&&k!=='can'){const m=v+d*.52;shot(y0,m,{k,ai:[x.ai]});shot(m,het,{k:'can',ai:[x.ai]});truoc='can'+x.ai;}else shot(y0,het,{k,ai:[x.ai]});dem++;t=het;
     if(e==='ngac')am(y0,'dau',.6);return;}
   // lời kể
   if(bang&&!x.nguoi&&!x.hinh){shot(y0,het,{k:'bang',b:bang});t=het;return;}bang=null;
   if(x.xoay){shot(y0,Math.min(het,y0+1.5),{k:'xoay',chu:x.xoay});am(y0,'vut',1);if(het>y0+1.6)shot(y0+1.5,het,{k:'rong'});t=het;return;}
   if(x.hinh){shot(y0,het,{k:'hinh',hinh:x.hinh,chu:x.chu,vat:x.vat});am(y0,'ting',.6);t=het;return;}
   if(ke){let N=x.nguoi;
     // Cho nhân vật được nhắc tên lên hình, nhưng giữ chỉ dẫn phân vai bằng tay.
     if(!N&&!lam.length&&kb.style!=='classic'&&!c.hai){
      const names=c.ds.filter(a=>coTu(bo(x.hien),bo(a))).slice(0,3);
      if(names.length)N=names.map(ten=>({ten,cu:[]}));
     }
     if(!N){N=lam.length?lam.map(l=>({...LAY(l),ten:l.ten,e:l.e,cu:l.cu||[]})):cuoiKe&&!/(^|\s)(tôi|mình)(\s|,|\.|$)/i.test(x.hien)&&dem%3?cuoiKe.map(p=>({ten:p.ten,cu:[]})):[{ten:kb.ke||c.ds[0],cu:[]}].filter(p=>p.ten);}lam=[];
     N=N.map(p=>({...p,cu:[...(p.cu||[])]})).filter((p,k)=>N.findIndex(q=>q.ten===p.ten)===k).slice(0,3);{const c0=N.find(p=>coTu(bo(x.hien),bo(p.ten)))||N[0];if(c0){if(!N.some(p=>p.do)&&!(c0.cu||[]).some(k=>/điện|ăn|bát|hộ chiếu/.test(k))){const d=doanDo(x.hien);if(d)c0.do=d;}{const d_=aiDeo(x.hien,Object.keys(kb.vai),kb.ke),n_=d_&&N.find(p=>p.ten===d_);if(n_)n_.kinh=1;else if(d_)kinh[d_]=1;}}}const tu=goiYKe15(x.hien),te=doanE(x.hien);N.forEach((p,k)=>{if(!p.cu)p.cu=[];if(!p.cu.length&&k===0&&tu)p.cu=[tu];if(!p.e)p.e=k===0?te||(p.cu.some(q=>/lau nước mắt/.test(q))?'khoc':'n'):te==='cuoi'?'cuoi':'n';});
     const ten=N.map(p=>p.ten),cungNhom=cuoiKe&&cuoiKe.length===N.length&&cuoiKe.every(p=>ten.includes(p.ten));if(!cungNhom)xepNhom([...ten].sort((a,b)=>Object.keys(kb.vai).indexOf(a)-Object.keys(kb.vai).indexOf(b)));else{const g={};ten.forEach(a=>g[a]=P[a].cho);}
     const entering22=kb.style!=='classic'&&!c.hai&&!x.vao&&!x.tia&&Explain22.enter(x,N);
     N.forEach(p=>{const q=P[p.ten];const cho={cho:{...q.cho},huong:q.huong};q.hien.push([y0,het+.001,cho]);if(x.vao||entering22===p.ten){const s=q.cho.x<0?-1:1;q.di.push({t:y0,d:Math.min(1.6,Math.max(.45,(het-y0)*.7)),x0:q.cho.x+s*1.7,x1:q.cho.x,het});for(let k=0;k<3;k++)am(y0+q.di.at(-1).d*(.15+k*.32),'buoc',.6);}const kn=p.cu.includes('nói');cu(p.ten,y0,{...LAY(p),e:p.e,cu:p.cu.length?p.cu:[]},1);if(kn)q.noi.push([v,v+d]);if(kb.style==="classic"&&!p.cu.length&&d>1.5&&!QUY_TAC_DIEN.some(([rx])=>bo(x.hien).search(rx)>=0)&&!(/sút /.test(x.hien)&&c.id==='bong_da_thpt'))q.ev.push({t:v+.35,cu:[N.length>1&&p===N[0]?'nói':['nói','suy nghĩ','thở dài','gật đầu'][(dem+q.s)%4]]});if(!x.vao&&p.cu.some(k=>k==='đi'||k==='chạy'))diChuyen(q,y0,het-y0,p.cu.includes('chạy'),am,het,N.filter(n=>n!==p&&P[n.ten]).map(n=>P[n.ten].cho.x));});
     const e=N[0]&&N[0].e;let k=x.tia?'tia':x.vao||entering22||N.some(p=>p.cu.some(k=>['đi','chạy','nhảy mừng','quỳ'].includes(k)))?'rong':dem===0?'rong':N.length>1?['nhom','rong','nhom'][dem%3]:['trung','can','rong','can'][dem%4];if(N.length===1&&['khoc','ngac'].includes(e)&&k==='trung')k='can';if(x.tia){am(y0,'dau',.9);am(y0,'vut',.8);}
     if(d>4.8&&k!=='tia'){const m=v+d*.5;shot(y0,m,{k,ai:ten});shot(m,het,{k:k==='can'?'trung':N.length>1?'nhom':'can',ai:ten});}else shot(y0,het,{k,ai:ten});cuoiKe=N;}
   else{const e=doanE(x.hien),ai=x.ai&&P[x.ai]?x.ai:null,H=co_(),chinh=ai||(H.find(p=>coTu(bo(x.hien),bo(p.ten)))||{}).ten||(kb.ke&&P[kb.ke]&&H.includes(P[kb.ke])?kb.ke:H[0]&&H[0].ten);if(chinh&&!x.ai){const d=doanDo(x.hien);if(d&&!P[chinh].vat.some(q=>q[0]>t-3))cu(chinh,v,{do:d});const d_=aiDeo(x.hien,Object.keys(kb.vai),kb.ke);if(d_)P[d_]?cu(d_,v,{kinh:1}):kinh[d_]=1;}if(chinh){const p=P[chinh],l=p.ev[p.ev.length-1];if(!l||l.t<t-1.4){const g=goiYKe15(x.hien);if(g&&g!=='đi'&&g!=='chạy')cu(chinh,v,{cu:[g],e});else if(e)cu(chinh,v,{e});}}
     let k=dem===0?'rong':H.length>1?['nhom','rong','can'][dem%3]:['trung','rong','can'][dem%3];shot(y0,het,{k,ai:k==='nhom'?undefined:chinh?[chinh]:undefined});}
   dem++;t=het;});
  if(t<t0+1.2){shot(t,t0+1.2,{k:'rong'});t=t0+1.2;}t+=ci===kb.canh.length-1?.5:(kb.canh[ci+1]||{}).noi?.02:.12;tl.shots[tl.shots.length-1].t1=t;tl.shots.find(s=>s.ci===ci).t0=t0;
  for(const p of Object.values(P)){if(ke){const h=p.hien[p.hien.length-1],L=tl.shots[tl.shots.length-1];if(h&&h[1]>=L.t0+.05)h[1]=1e9;const h0=p.hien[0];if(h0&&h0[0]<t0+.2)h0[0]=t0;}p.ev.sort((a,b)=>a.t-b.t);p.mat.sort((a,b)=>a[0]-b[0]);if(!p.ev.length)p.ev.push({t:t0-1,cu:[]});}
  for(const s of tl.shots)if(s.ci===ci&&haiNoi){const a=(s.ai||[]).find(a=>P[a]);s.ben=a&&benB(a)?1:0;if(s.ai)s.ai=s.ai.filter(a=>!P[a]||benB(a)===!!s.ben);}if(haiNoi)for(const p of Object.values(P))if(!p.ev.some(e=>e.cu.includes('gọi điện')))p.ev=[{t:t0-1,cu:['gọi điện']}];else p.ev=p.ev.filter(e=>e.cu.length&&!e.cu.includes('nói'));
  tl.canh.push({angle45:c.angle45,noi:c.noi,noiSau:(kb.canh[ci+1]||{}).noi,t0,t1:t,id:c.id,b:c.b,hai:haiNoi&&{id:haiNoi.id,b:KHO[haiNoi.id].buoi[0]},P,amb:c.rain||c.muc.some(x=>rain232(x.hien))?'mua':c.b==='dem'&&AMB[gocCanh(c.id)]==='que'?'dem':AMB[gocCanh(c.id)]||(D.ngoaiTroi?c.b==='dem'?'dem':'que':'phong')});});
 lapDien15(tl,lines15);
 tl.shots=chiaGocDai(tl);
 if(kb.style!=="classic"){Motion20.plan(tl,lines15,["v3","explainer"].includes(kb.style)?"auto":kb.style);Director21.plan(tl,lines15);Acting212.plan(tl,lines15);Continuity213.plan(tl,lines15);Explain22.plan(tl,lines15,kb.style==="v3"?"explainer":kb.style);if(kb.style==="v3")Director3.plan(tl,lines15,kb.hints3);}
 tl.shots.forEach((s,i)=>{s.i=i;s.co=s.k==='ket'?'chu':s.k;s.x0=s.k!=='rong'&&s.k!=='xoay'?0:(i%2?-1:1);});if(kb.seed23!=null)Cast23.camera(tl,kb.seed23);if(kb.cut42)Cuts42.plan(tl,lines15,kb);tl.T=Math.round(t*1000)/1000;return TL_=tl;}
// Lối đi hội thoại: mỗi người giữ một khoảng riêng, kể cả khi cùng bước.
function diThoai(p,t,chay,am,khac,moCanh){
 if(!p?.cho)return;
 const q=p.cho, van=dien_(p,t).van;
 let a=van?van(t).x:q.x,b=q.x;
 const speed=chay?1.35:.72, gap=.78;
 let lo=q.tr,hi=q.ph;
 for(const ban of khac){
  const x=ban.cho.x;
  if(x>q.x)hi=Math.min(hi,(q.x+x-gap)/2);
  else lo=Math.max(lo,(q.x+x+gap)/2);
 }
 // Ở rìa nhóm, bước từ ngoài vào đúng chỗ, dừng trước lượt thoại.
 if(moCanh&&khac.length&&khac.every(o=>o.cho.x>q.x))
  a=Math.max(q.trai??lo,b-speed*.88);
 else if(moCanh&&khac.length&&khac.every(o=>o.cho.x<q.x))
  a=Math.min(q.phai??hi,b+speed*.88);
 else{
  const xa=hi-a>a-lo?hi:lo;
  b=a+kep(xa-a,-speed*1.75,speed*1.75);
 }
 const L=Math.abs(b-a);
 if(L<.12)return;
 const d=L/speed;
 p.di.push({t,d,x0:a,x1:b,mai:1,chay,hoiThoai:true});
 const buoc=chay?.435:.3335;
 for(let i=0;(i+.4)*buoc<L;i++)am(t+(i+.4)*buoc/speed,'buoc',.6);
}
function diChuyen(p,t,d,chay,am,het,ng=[]){if(!p||!p.cho)return;const q={...p.cho};for(const x of ng){if(x>q.x)q.ph=Math.max(q.x,Math.min(q.ph,x-.6));else q.tr=Math.min(q.x,Math.max(q.tr,x+.6));}const v=chay?1.35:.72,L=Math.min(v*d,Math.max(.12,q.ph-q.tr)),phai=q.ph-q.x>=q.x-q.tr;let a=phai?Math.max(q.tr,q.x-L*.4):Math.min(q.ph,q.x+L*.4),b=phai?a+L:a-L;b=Math.max(q.tr,Math.min(q.ph,b));p.di.push({t,d,x0:a,x1:b,mai:1,chay,het});for(let k=0;k*.42<d;k++)am(t+k*(chay?.26:.42),'buoc',.6);}
const viTri=(p,t)=>{const h=p.hien.find(([a,b,c])=>c&&a<=t+.001&&b>t);return h?h[2]:{cho:p.cho,huong:p.huong};};
function dien_(p,t){const v=viTri(p,t),q={x:v.cho.x,z:v.cho.z,yaw:v.huong,vai:p.vai,s:p.s,ev:p.ev};
 if(p.vat.length)q.vat=t=>{let m=null;for(const x of p.vat){if(x[0]>t)break;m=x;}if(!m||!m[1]||!VAT[m[1]])return null;const D=VAT[m[1]],C=CAM_TAY[D.cam]||{},w=m[3]?1:mem((t-m[0])/.35),L=(a,b)=>a.map((v,i)=>tr(b[i],v,w)),tay={};if(C.T)tay.T=L(C.T,NGHI_T);if(C.P)tay.P=L(C.P,NGHI_P);if(m[4]===42)Cuts42.grip(m[1],tay,t-m[0]);return{id:m[1],cam:D.cam,doc:m[2],tay};};
 q.noi=t=>{const n=p.noi.find(([a,b])=>t>=a-.05&&t<=b+.1);if(!n)return{mo:0,gat:0};const e=Math.min(1,ENVs(t));return{mo:p.sync21?Director21.mouth(t,n,e):e,gat:.02*Math.sin((t-n[0])*7.3+p.s)*mem((t-n[0])/.2)*(1-mem((t-n[1]+.1)/.2))+.018*e};};
 const D=[...p.di].reverse().find(d=>t>=d.t-(d.het?0:.3)&&!(d.het&&t>=d.het));if(D)q.van=t=>{const u=t-D.t,T=D.d,L=Math.abs(D.x1-D.x0),s=D.x1>D.x0?-1:1;const k=D.mai?kep(u/T):(k=>k<.8?k/.8*.9:.9+.1*(1-Math.pow(1-(k-.8)/.2,2)))(kep(u/T)),x=tr(D.x0,D.x1,k),w=D.mai?mem((u+.3)/.3)*(1-mem((u-T)/.3)):mem((u+.3)/.3)*(1-mem((u-T*.86)/(T*.2)));return{x,z:q.z,w:L<.05?0:w,phi:L*k/(D.chay?.87:.667),yaw:s*1.12,chay:D.chay};};return q;}
const LEN={khoc:'buon'};
function matCua(p,t,noi_,deo){let e='n',t0=-9;for(const[a,x]of p.mat){if(a>t)break;if(x!==e){e=x;t0=a;}}const phanUng=p.dien15?.find(a=>a.start+.08<=t&&a.stop-.06>t);
 if(phanUng?.k==='shy21'||phanUng?.k==='bashful21')e='vua';
 if(phanUng?.k==='recoil21'||phanUng?.k==='stun21')e=t-phanUng.start<.4?'ngac':'buon';
 if(phanUng&&noi_<.04){
  if(phanUng.k==='ngac15')e='ngac';
  if(phanUng.k==='gãi đầu')e='cuoi';
  if(phanUng.k==='vuốt tóc')e='vua';
  if(phanUng.k==='che mặt')e='buon';
 }
 const mood=p.mood22?.find(a=>a.start<=t&&a.stop>t);if(mood)e=mood.e;
 const R=sr(p.s*7+3),L=[];let x=R()*2;while(x<t+1){L.push(x);x+=1.9+R()*2.6;}const nh=Math.max(chop(t,L.slice(-4)),t0>0?chop(t,[t0]):0),kh=e==='khoc';const act=Acting212.face(p,t);return matVai(p.vai,act.shock?"ngac":LEN[e]||e,{...(deo?{kinh:deo>0?1:0}:{}),nham:mood?.e==='gian'?.45:kh?Math.max(nh,.25):nh,speech21:p.sync21&&p.noi.some(([a,b])=>t>=a&&t<=b),m:noi_>.04?Math.min(1,noi_*1.05):undefined,nx:.22*nhe(t*.5,p.s+11)-(p.nhin||0),ny:phanUng?.k==='ngẩng đầu'?-.68:e==='buon'||kh?.35:.1*nhe(t*.4,p.s+13),may:e==='buon'||kh?.5+.4*nhe(t*.6,p.s):e==='n'?.25*Math.max(0,nhe(t*.7,p.s+1)):0,le:kh?kep((t-t0)/1.5)*.85:undefined,...act,...(p.teeth3||p.prior3?Director3.face(p,t):{})});}
const BALO=new Set(['san_bay','cong_truong','ga_tau','pho_dem']);
// Anchor vertical parallax on the subject so the subtitle safe area stays clear.
function mayQuay(s,c,D,P,t){
 const cam=mayQuayGoc45(s,c,D,P,t);
 const a=c.angle45||D.angle45;
 if(!a||a===1||s.sut15||s.act212||s.hands20||c.hai)return cam;
 if(a===6){
  cam.f*=.82;
  cam.hor=960+(cam.hor-960)*.82;
  return cam;
 }
 const front=P.filter(p=>!s.ai||s.ai.includes(p.ten));
 const focus=s.k==='rong'||s.k==='nhom'||!front.length?P:front;
 const pos=focus.map(p=>{const q=dien_(p,t);return q.van?q.van(t):q});
 const depth=pos.length?pos.reduce((v,p)=>v+p.z,0)/pos.length:2.75;
 const scale=cam.f/Math.max(.65,depth-cam.z);
 if(a===2||a===3){
  const sign=a===2?-1:1;
  if(pos.length>1){cam.f*=.88;cam.hor=960+(cam.hor-960)*.88;}
  // Limit lateral displacement to the free margin of the selected subjects.
  const gap=pos.reduce((m,p)=>Math.min(m,W*.405-(sign*(p.x-cam.x)+.51)*cam.f/Math.max(.65,p.z-cam.z)),W*.16);
  cam.x+=sign*Math.min(.48,Math.max(0,gap)/scale);
 }else if(a===4||a===5){
  const dy=a===4?.68:-.55;
  cam.y+=dy;cam.hor-=dy*scale;
 }
 if(pos.length)cam.tinh=false;
 return cam;
}
function mayQuayGoc45(s,c,D,P,t){const k=mem((t-s.t0)/Math.max(.8,s.t1-s.t0)),goc={x:0,y:1.35,z:-1,f:1330,hor:930,...(D.cam||{})};const dau=p=>{const q_=dien_(p,t),v=q_.van?q_.van(t):q_;let g=0;for(const e of p.ev){if(e.t>s.t1-.2)break;g=e.cu.includes('quỳ')?.31:e.cu.includes('ngồi')?.24:0;}return{x:v.x,z:v.z,y:(1.50-g)*((VAI[p.vai]||{}).sc||1)};};
 if(s.k==='rong'||!P.length){const h=P.map(dau),mx=h.length?h.reduce((a,b)=>a+b.x,0)/h.length:0;const x=goc.x+mx*.35*(.6+.4*k)+s.x0*(P.length===2?.22:.10)*(k-.5);
  let z=goc.z+.16+.40*k;
  // Dành khoảng trống cho cả vai và bàn tay ở biên khung dọc.
  if(P.some(p=>p.di.some(a=>a.hoiThoai&&a.t<s.t1&&a.t+a.d>s.t0))){
   for(const a of h)z=Math.min(z,a.z-(Math.abs(a.x-x)+.38)*goc.f/(W*.46));
  }
  if(s.sut15&&c.P[s.sut15.p]?.sync21){
   const a=s.sut15,dt=t-a.hit;
   // Follow through only after contact, ease back if the wide shot continues.
   const w=mem(dt/.54)*(1-mem((dt-.58)/.56));
   return {...goc,x:x+a.sign*(a.high?.92:1.36)*w,z,y:goc.y+(a.high?.54:.12)*w,tinh:false};
  }
  return{...goc,x,z,f:goc.f};}
 const N=(s.ai?P.filter(p=>s.ai.includes(p.ten)):P);let H_=(N.length?N:P).map(dau);if(s.k==='nhom'&&H_.length<2)H_=P.map(dau);const xa=Math.min(...H_.map(h=>h.x)),xb=Math.max(...H_.map(h=>h.x)),x=(xa+xb)/2,z=H_.reduce((a,b)=>a+b.z,0)/H_.length,y=Math.max(...H_.map(h=>h.y)),yy=H_.reduce((a,b)=>a+b.y,0)/H_.length;
 let f,sc_,Y;if(s.k==='can'&&H_.length===1){f=2150;sc_=s.focus3?1390:960;Y=s.focus3?745:790;}else if(s.k==='trung'&&H_.length===1){f=1720;sc_=640;Y=700;}else{f=1560;sc_=Math.min(640,W/(xb-xa+.98));Y=740;}
 const dz=f/sc_,cy=1.28,hor=Y+(yy-cy)*sc_;const theo=P.some(p=>p.di.some(a=>a.t<s.t1&&a.t+a.d>s.t0));
 return{x,y:cy,z:z-dz,f,hor,tinh:!theo};}
const hopDen=(g,a)=>{if(a<=0)return;g.save();g.globalAlpha=Math.min(1,a);g.fillStyle='#0b0616';g.fillRect(0,0,W,H);g.restore();};
// V1: tính từ thời gian tuyệt đối để các phần render độc lập cho cùng kết quả.
function chiaGocDai(tl){
 return tl.shots.flatMap(s=>{
  const c=tl.canh[s.ci],d=s.t1-s.t0;
  if(s.sut15||c.hai||s.chu||d<3.6||!['rong','nhom'].includes(s.k))return [s];
  const P=Object.values(c.P).filter(p=>p.cho&&p.hien.some(([a,b])=>a<s.t1&&b>s.t0));
  if(!P.length||P.length>2||P.some(p=>!p.hien.some(([a,b])=>a<=s.t0+.01&&b>=s.t1-.02)
     ||p.di.some(x=>x.t<s.t1&&x.t+x.d>s.t0)))return [s];
  // Cắt ở ranh giới cụm phụ đề gần giữa câu, giữ nguyên mốc tiếng.
  const giua=s.t0+d*.48;
  const moc=tl.phude.map(p=>p.t0).filter(t=>Math.abs(t-giua)<d*.15)
    .sort((a,b)=>Math.abs(a-giua)-Math.abs(b-giua))[0]??giua;
  const ai=P.map(p=>p.ten);
  const k=s.k==='nhom'?'rong':P.length===2?'nhom':'trung';
  return [{...s,t1:moc},{...s,t0:moc,k,ai}];
 });
}

// Motion 1.5. Một kế hoạch theo thời gian tuyệt đối dùng chung cho xem thử và dựng từng phần.
// Mốc từ là ước lượng trong cụm phụ đề từ thời lượng giọng, không phải nhận dạng âm vị.
const QUY_TAC_DIEN=[
 [/vẫy (?:tay|chào)|giơ tay chào/gu,'vẫy tay'],
 [/gãi đầu|ngượng (?:ngùng|nghịu)|bối rối/gu,'gãi đầu'],
 [/vuốt (?:mái )?tóc|hất tóc/gu,'vuốt tóc'],
 [/ngẩng (?:mặt|đầu)|ngước (?:mắt|nhìn)|nhìn lên trời/gu,'ngẩng đầu'],
 [/ôm đầu|vò đầu|hoảng hốt/gu,'ôm đầu'],
 [/che mặt|ôm mặt|bất lực/gu,'che mặt'],
 [/che miệng|bụm miệng/gu,'che miệng'],
 [/chống nạnh/gu,'chống nạnh'],[/khoanh (?:hai )?tay/gu,'khoanh tay'],
 [/chỉ (?:tay|vào|về phía)/gu,'chỉ tay'],[/vỗ tay/gu,'vỗ tay'],
 [/lắc đầu/gu,'lắc đầu'],[/gật (?:gù|đầu)/gu,'gật đầu'],
 [/cúi (?:chào|đầu)/gu,'cúi chào'],[/suy nghĩ|chống cằm|đắn đo/gu,'suy nghĩ'],
 [/nhảy (?:cẫng|mừng)/gu,'nhảy mừng'],[/thở dài/gu,'thở dài'],
 [/lau mồ hôi/gu,'lau mồ hôi'],[/lau nước mắt/gu,'lau nước mắt']
];
const phuDinh15=truoc=>/(?:không|đừng|chưa|chẳng|cấm|khỏi|đâu có)(?:\s+(?:được|hề|từng|có|muốn|dám|nên|còn|phải|định|thể|lại|bao giờ)){0,3}\s*$/u.test(truoc);
function goiYKe15(text){
 const txt=bo(text),g=doanC(txt);
 // Không để bộ đoán cũ chiếm cả câu nếu đã có động tác theo cụm từ.
 if(!g)return null;
 
 if(QUY_TAC_DIEN.some(([rx,k])=>g===k&&txt.search(rx)>=0))return null;
 if(g==='suy nghĩ'&&/sút |vẫy tay|gãi đầu|vuốt tóc|chỉ tay/.test(txt))return null;
 return g;
}
function mocTu15(text,i,line){
 let pos=0;
 for(const p of line.cum){
  const cum=p.s.toLowerCase().replaceAll('|',' ').replace(/^[“”]|[“”]$/g,'');
  const j=text.indexOf(cum,pos);
  if(j<0)continue;
  pos=j+cum.length;
  if(i>=j&&i<pos)return p.t0+(p.t1-p.t0)*(i-j)/cum.length;
 }
 return line.v+line.d*i/Math.max(1,text.length);
}
function lapDien15(tl,lines){
 for(const l of lines){
  const {x,v,d,ci}=l,c=tl.canh[ci],end=v+d,txt=(x.hien||'').toLowerCase().normalize('NFC');
  const shots=tl.shots.filter(s=>s.ci===ci&&s.t0<end&&s.t1>v);
  if(!shots.length||!txt||c.hai||shots.some(s=>!['rong','nhom','trung','can'].includes(s.k)))continue;
  const P=Object.values(c.P).filter(p=>p.cho&&p.hien.some(([a,b])=>a<=v+.001&&b>=end-.01));
  if(!P.length)continue;
  const ai=P.find(p=>p.ten===x.ai)||P.find(p=>coTu(txt,bo(p.ten)))||P.find(p=>shots[0].ai?.includes(p.ten))||P[0];
  const ke=x.k==='ke';
  const nguoi=i=>{
   // Lấy tên gần nhất phía trước động từ, không gán hành động kể lại cho người đang nói.
   const truoc=txt.slice(0,i);
   let who=ai,last=-1;
   for(const p of P)for(const m of truoc.matchAll(new RegExp('(?<![\\p{L}])'+bo(p.ten).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}])','gu')))
    if(m.index>last){last=m.index;who=p;}
   return who;
  };
  const ban=P.find(p=>p!==ai&&coTu(txt,bo(p.ten)))||P.filter(p=>p!==ai).sort((a,b)=>Math.abs(a.cho.x-ai.cho.x)-Math.abs(b.cho.x-ai.cho.x))[0];
  const chan=p=>p.di.some(a=>a.t<end&&a.t+a.d>v)||p.vat.filter(a=>a[0]<=v).at(-1)?.[1]||
   x.nguoi?.some(n=>n.ten===p.ten&&(n.do||n.cu15))||p.ev.some(e=>e.t>=v-.38&&e.t<end&&e.cu.some(k=>['ngồi','quỳ','gọi điện','bê bát','ăn','ôm','tát','làm việc','xem điện thoại'].includes(k)));
  const them=(p,start,stop,k)=>{
   start=Math.max(start,v-.08);stop=Math.min(stop,end+.03);
   if(!p||stop-start<.36||chan(p))return;
   const truoc=p.dien15?.at(-1);
   if(truoc&&truoc.stop>start){
    if(truoc.k===k&&Math.abs(truoc.start-start)<.55)return;
    if(start-truoc.start<.4)return;
    truoc.stop=start;
   }
   (p.dien15??=[]).push({start,stop,k});
  };
  const cam=i=>phuDinh15(txt.slice(0,i));
  if(ke){
   const sut=/sút (?:quả |trái )?bóng|sút lên trời|tung cú sút|đá (?:quả|trái) bóng/u.exec(txt);
   if(sut&&c.id==='bong_da_thpt'&&!c.sut15&&d>=1.8&&!cam(sut.index)&&P.length<=2){
    const p=nguoi(sut.index);
    if(!chan(p)&&!p.di.length&&!p.ev.some(e=>e.t>=v-.45&&e.t<end&&e.cu.some(k=>k!=='nói'))){
     const hit=kep(mocTu15(txt,sut.index,l),v+.82,end-.82),sign=p.cho.x>0?-1:1;
     const a=c.sut15={p:p.ten,hit,sign,high:/lên trời|lên cao|bay cao/.test(txt)};
     const other=P.find(q=>q!==p);
     for(const s of shots)if(s.t0<hit+.63&&s.t1>hit-.8){s.k='rong';s.ai=[p.ten];s.sut15=a;}
     // Cắt sang phản ứng sau khi bóng rời khung, không cắt ngang chân sút.
     const cut=hit+.72;
     if(shots.length===1&&end-cut>1.05){
      const s=shots[0];tl.shots.splice(tl.shots.indexOf(s)+1,0,{...s,t0:cut,k:other?'nhom':'trung',ai:P.map(z=>z.ten),sut15:null});s.t1=cut;
     }
     p.sut15=a;
     if(other){them(other,hit+.14,hit+1.06,a.high?'ngẩng đầu':'ngac15');them(other,hit+1.11,hit+2.46,'che mặt');}
     if(!/vuốt tóc|hất tóc/.test(txt)&&/tự tin|nam chính|đẹp trai|bảnh/.test(txt))them(p,Math.max(hit+1.14,end-1.6),end,'vuốt tóc');
     tl.am.push({t:hit,ten:'dau',to:.45});
    }
   }
   const events=[];
   for(const [rx,k] of QUY_TAC_DIEN)for(const m of txt.matchAll(rx)){
    if(cam(m.index))continue;
    const p=nguoi(m.index),at=mocTu15(txt,m.index,l);
    if(c.sut15&&Math.abs(at-c.sut15.hit)<1.35)continue;
    events.push({p,k,at});
   }
   events.sort((a,b)=>a.at-b.at);
   events.forEach(({p,k,at},i)=>{
    const next=events.slice(i+1).find(e=>e.p===p);
    them(p,at-.18,Math.min(at+1.27,(next?.at??Infinity)-.13),k);
   });
   if(!events.length&&/xin số|ngại ngùng|quê quá|muối mặt/.test(txt))them(ai,end-1.55,end,'gãi đầu');
   // Khi lời kể chuyển chủ thể, mở góc cho cả hai hoặc chuyển sang đúng người.
   for(const s of shots){
    if(s.sut15||!['can','trung'].includes(s.k))continue;
    const ten=[...new Set(events.filter(e=>e.at>=s.t0&&e.at<s.t1).map(e=>e.p.ten))];
    if(ten.length>1)s.k='nhom';
    if(ten.length)s.ai=ten;
   }
  }else{
   // Câu thoại chỉ gợi ý ngữ điệu, không diễn lại hành động mà người nói đang kể.
   const hoi=/[?？]|sao vậy|thật à/.test(txt),soc=/vỡ|hóa đơn|phạt|trời ơi|chết rồi|phản lưới|đền tiền/.test(txt);
   if(!x.cu?.length&&!x.do){
    if(/^(?:hả|ủa|ơ kìa|trời ơi|ôi trời|gì cơ)(?:[!?,. ]|$)/.test(txt))them(ai,v,end,'ngac15');
    else if(/(?:đâu rồi|nhìn kìa|đằng kia|ở kia)/.test(txt))them(ai,v,end,'chỉ tay');
    else if(/^(?:xin chào|chào mọi người|chào các bạn|tạm biệt)/.test(txt))them(ai,v,end,'vẫy tay');
    else if(/xin lỗi|xin trả góp/.test(txt))them(ai,v,end,'chắp tay');
    else if(/đẹp trai|xinh gái|tự tin/.test(txt))them(ai,v,end,'vuốt tóc');
    else if(hoi)them(ai,v+.04,Math.min(end,v+1.35),'hoi15');
   }
   if(ban&&d>.65){
    const m=txt.search(/vỡ|hóa đơn|phạt|trời ơi|chết rồi|phản lưới|đền tiền/);
    const t=soc?Math.min(end-.56,mocTu15(txt,m,l)+.13):v+d*.36;
    them(ban,t,t+1.06,soc?'ngac15':hoi?'nghe15':/đẹp trai|áp lực|đùa/.test(txt)?'lắc đầu':'gật đầu');
   }
  }
  // Chỉ ngắt các góc dài; giữ cảnh toàn khi có chuyển động chân.
  if(d>3.2&&shots.length===1&&!c.sut15&&!P.some(chan)&&!P.some(p=>p.di.length)){
   const s=shots[0],at=l.cum.map(p=>p.t0).find(t=>t>v+d*.36&&t<end-.98)??v+d*.57;
   if(['can','trung'].includes(s.k)){
    tl.shots.splice(tl.shots.indexOf(s)+1,0,{...s,t0:at,k:ban?'nhom':s.k==='can'?'trung':'can',ai:ban?[ai.ten,ban.ten]:[ai.ten]});s.t1=at;
   }
  }
 }
 tl.am.sort((a,b)=>a.t-b.t);
}
function dongTac15(d,p,t,s,P,q){
 if(s?.act212?.who===p.ten)return Acting212.pose(d,p,t);
 if(q.vat?.(t)||q.van?.(t)?.w>0||d.gh||d.hc||d.phep)return d;
 const ev=q.ev.filter(e=>e.t<=t).at(-1),keys=ev?.cu||[];
 const h=p.dien15?.find(a=>a.start<=t&&a.stop>t);
 const mix=(a,b,w)=>a.map((v,i)=>tr(v,b[i],w));
 if(h&&keys.every(k=>k==='nói'||k==='đi'||k==='chạy')){
  const u=t-h.start,w=mem(u/.24)*mem((h.stop-t)/.27);
  const g=CUCHI[h.k]?.(u,p.s)||({
   nose22:{P:[.045,.705,.32,.94,-.46,.08],than:[-.09,0,.04],dau:[.1,-.05,-.08]},
   shy21:{dau:[.12,-.16,.15],than:[.045,.05,.04],P:[.12,.48,.32,1,-.58,0]},
   bashful21:{dau:[.18,.1,-.06],than:[.08,-.07,0]},
   recoil21:{dau:[-.16,.06,.07],than:[-.18,0,-.055],P:[.39,.51,.32,1,-.53,0],T:[-.39,.52,.32,-1,-.53,0]},
   stun21:{dau:[.18,-.04,-.09],than:[.13,0,0]},
   nghe15:{dau:[.095,.06,-.13],than:[.125,0,-.05]},
   hoi15:{dau:[-.08,0,.13],P:[.30,.36,.34,.8,-.64,.1],than:[.085,0,0]},
   ngac15:{dau:[-.22,0,-.07],than:[-.14,0,.055],T:[-.26,.28,.24,-1,-.5,0],P:[.26,.31,.24,1,-.5,0]}
  })[h.k];
  if(g){
   for(const [k,v] of [['ikT','T'],['ikP','P'],['dau','dau'],['than','than']])if(g[v])d[k]=mix(d[k],g[v],w);
   for(const k of ['hong','hz','y'])if(g[k]!=null)d[k]=tr(d[k],g[k],w);
  }
  if(h.k==='vẫy tay')d.chao=w;
  if(h.k==='chỉ tay')d.chi=w;
 }
 if(keys.some(k=>['khoanh tay','chống nạnh','suy nghĩ'].includes(k))){
  const a=q.noi(t).mo,weight=mem((t-ev.t)/.35);
  d.dau[2]+=weight*.055*Math.sin((t-ev.t)*3);
  d.than[0]+=weight*.045*a;
 }
 if(keys.includes('vẫy tay')||keys.includes('chỉ tay')){
  const u=t-ev.t,dungLai=mem((u-.12)/.27)*(1-mem((u-1.26)/.56));
  if(keys.includes('vẫy tay'))d.chao=dungLai;
  else d.chi=dungLai;
  d.ikP=mix(d.ikP,NGHI_P,mem((u-1.32)/.54));
 }
 if(d.chi){
  // Chọn tay ở phía người đối diện thay vì chĩa thẳng vào ống kính.
  const ban=P.filter(a=>a!==p).sort((a,b)=>Math.abs(q.x-a.cho.x)-Math.abs(q.x-b.cho.x))[0];
  const ben=ban&&ban.cho.x>q.x?-1:1;
  if(ben<0)d.ikP=mix(d.ikP,NGHI_P,d.chi);
  const key=ben<0?'ikT':'ikP';
  d[key]=mix(d[key],[.48*ben,.47,.365,ben,-.75,-.2],d.chi);
  d.chi*=ben;
 }
 if(p.props20)Motion20.pose(d,p,t);
 if(p.acts212)Acting212.pose(d,p,t);
 const sut=p.sut15;
 if(!sut)return d;
 const u=t-sut.hit,side=sut.sign;
 if(u< -1.22||u>1.12)return d;
 const w=mem((u+1.22)/.43)*(1-mem((u-.58)/.54));
 const lung=mem((u+.76)/.5)*(1-mem((u+.16)/.24));
 const da=mem((u+.20)/.34)*(1-mem((u-.2)/.44));
 d.yaw=tr(d.yaw,Math.PI-side*1.08,w);
 d.hx=tr(d.hx,.075*side,w);d.hong=tr(d.hong,.63-.052*lung+.017*da,w);
 d.than=mix(d.than,[.13+.16*lung-.26*da,.18*side*(lung-da),-.08*side],w);
 d.dau=mix(d.dau,[.27-.67*mem((u+.05)/.45),0,.03],w);
 d.ikT=mix(d.ikT,[-.48,.21,.02+.29*side*(lung-da),-1,-.4,0],w);
 d.ikP=mix(d.ikP,[.48,.21,.02-.29*side*(lung-da),1,-.4,0],w);
 // Dồn trọng tâm lên chân trụ. Giữ gần nguyên hướng giày khi lấy đà.
 const k=side>0?'botT':'botP';
 const poses=[[-1,.09,0,0],[-.6,.12,-.06,.16],[-.22,.31,-.31,.72],[0,.123,.145,-.08],[.16,.44,.49,-.42],[.56,.09,.06,0]];
 let b=1;while(b<poses.length-1&&u>poses[b][0])b++;
 const A=poses[b-1],B=poses[b],m=mix(A,B,mem((u-A[0])/(B[0]-A[0])));
 d[k]=mix(d[k],[-.105*side,m[1],m[2],m[3]],w);
 return d;
}
function veSut15(S,g,cam,c,t){
 const a=c.sut15,u=t-a.hit;
 if(u>.75)return;
 const p=c.P[a.p],q=dien_(p,a.hit),s=a.sign,sc=(VAI[p.vai]?.sc||1);
 // Đặt tâm bóng trước mũi giày ở mốc chạm. Sau mốc này bóng bay độc lập.
 const hit=dang(dongTac15(tuThe(q,a.hit),p,a.hit,null,[p],q));
 const ankle=hit.J[s>0?11:14],foot=hit.J[s>0?15:16];
 const start=raNgoai(hit,ankle.map((v,i)=>v+.36*foot[i]));
 const r=.15*sc,dt=Math.max(0,u);
 const x=start[0]+s*(a.high?3.55:5.9)*dt,z=start[2]-.92*dt;
 const y=r+(a.high?6.25:3.55)*dt-4.905*dt*dt;
 if(y<0||Math.abs(pj(cam,[x,y,z])[0]-W/2)>W*.66)return;
 if(y<1.3)bongDat(g,cam,x-.12,z,r,.38*(1-y/1.3));
 const V=KN.V||(KN.V=new VeVat(KN.N)),v=V.luoi('bong_da');
 const angle=-s*dt*14,co=Math.cos(angle),si=Math.sin(angle);
 const R=([a,b,c])=>[co*a-si*b,si*a+co*b,c];
 const f=([a,b,c])=>R([a,b-.05,c]).map((e,i)=>[x,y,z][i]+sc*e);
 const im=V.ve(cam,v,f,R,{vien:3,B:BUOI[S.b]});
 if(im)g.drawImage(im,0,0);
}

function sanSut15(){
 const id='__motion15_san',san=KHO.bong_da_thpt;
 KHO[id]??={...san,dung:(L,b)=>san.dung(L,b,true)};
 return id;
}

function nhipDien(s,P,p,t,q){
 const d=tuThe(q,t);
 if(!['rong','nhom','can','trung'].includes(s.k)||!P.length)return d;
 const u=t-s.t0,len=s.t1-s.t0;
 const fade=mem(u/.24)*mem((len-u)/.26);
 if(!fade||q.vat?.(t)||q.van?.(t)?.w>0||d.hc||d.gh||d.phep)return d;
 // Cử chỉ chỉ định và đạo cụ luôn ưu tiên. Chờ tay về nghỉ sau hành động.
 const ev=q.ev.filter(e=>e.t<=t).at(-1);
 if(ev&&(ev.cu.some(k=>k!=='nói')||(!ev.cu.length&&!ev.cat&&t-ev.t<.35)))return d;
 const noi=P.find(a=>a.noi.some(([b,e])=>b<s.t1&&e>s.t0));
 const chinh=noi||P.find(a=>s.ai?.includes(a.ten))||P[0];
 const phu=p!==chinh;
 const ban=phu?chinh:P.find(a=>a!==p);
 const ben=ban?Math.sign(q.x-viTri(ban,t).cho.x):((p.s%2)?1:-1);
 const tre=phu?.24+.09*(P.indexOf(p)%3):.03;
 const x=u-tre;
 const nhan=(a,r,h,f)=>mem((x-a)/r)*mem((a+r+h+f-x)/f);
 // Cuối câu dài, nhìn lại người đối diện.
 const fin=len>2.25?fade*nhan(len-tre-1.05,.25,.24,.48):0;
 const quay=fade*nhan(0,.36,.62,.55)+.55*fin;
 const gat=fade*(nhan(.22,.18,.04,.26)+.6*nhan(1.38,.21,.06,.29));
 const nhac=fade*nhan(.08,.36,.46,.48);
 d.dau[0]+=(phu?.16:.085)*gat-.045*quay;
 d.dau[1]+=ben*(phu?.24:.13)*quay;
 d.dau[2]+=ben*(phu?.08:-.055)*nhac;
 d.than[0]+=(phu?.065:.035)*nhac;
 d.than[1]+=ben*.075*quay;
 d.hx+=ben*(.023*nhac-.014*fin);
 d.dau[0]+=(phu?.09:.045)*fin;
 d.dau[2]-=ben*.07*fin;
 // Người nói giữ tayNoi, nhấn vai và cổ tay theo nhịp thoại.
 if(noi===p||ev?.cu.includes('nói')){
  const w=.022*gat+.012*nhac;
  for(const side of ['T','P']){
   const tay=d['ik'+side];
   if(tay[1]>.12){
    const a=mem((tay[1]-.12)/.16);
    d['vai'+side]=[w*a,.6*w*a];
    d['ik'+side]=tay.map((v,i)=>v+(i===1?w:i===2?w*.8:0)*a);
   }
  }
 }else if(!phu||!noi){
  // Lời dẫn: lần lượt mở tay và đáp lại, không giả khẩu hình.
  const w=fade*nhan(phu?.62:.04,.38,.37,.45);
  const side=ben>0?'P':'T',a=d['ik'+side];
  if(!phu&&fin>0){
   const khac=side==='P'?'T':'P';
   const dich2=[-ben*.21,.30,.32,-ben*.82,-.5,-.2];
   d['ik'+khac]=d['ik'+khac].map((v,i)=>tr(v,dich2[i],fin));
  }
  const dich=[ben*.235,phu?.26:.38,.32,ben*.88,-.53,-.15];
  d['ik'+side]=a.map((v,i)=>tr(v,dich[i],w));
  d['vai'+side]=[.025*w,.018*w];
 }
 return d;
}

// Lia và tiến máy trong phần hình. Chữ được vẽ sau khi khôi phục canvas.
function khungDong(g,s,t,P){
 if(!P.length||!['rong','nhom','can','trung'].includes(s.k))return;
 const k=mem((t-s.t0)/Math.max(.95,s.t1-s.t0));
 const huong=s.i%2?-1:1, rong=s.k==='rong';
 const nhieu=P.length>2||P.some(p=>p.di.some(v=>v.t<s.t1&&v.t+v.d>s.t0));
 if(s.move23!=null&&!nhieu){
  const u=mem((t-s.t0)/(s.t1-s.t0)),z=1+.043*(s.move23<2?u:1-u);
  g.translate(W/2+(s.move23%2?1:-1)*(z-1)*W*.33,H*.56);g.scale(z,z);g.translate(-W/2,-H*.56);
 }
 if(s.style20)return Motion20.camera(g,s,t,nhieu);
 const z=1+(nhieu?.035:rong?.068:s.k==='nhom'?.097:.115)*(s.i%3===1?1-k:k);
 const lech=huong*(z-1)*W*(rong?.24:.32);
 const y=rong?H*.63:760;
 g.translate(W/2+lech,y);g.scale(z,z);g.translate(-W/2,-y);
}

function veKB(t){const g=G0,tl=TL_;if(KN&&KN.N.g.isContextLost())throw Error('mất bộ vẽ 3D');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';const s=tl.shots.find(s=>t<s.t1)||tl.shots[tl.shots.length-1],c=tl.canh[s.ci],u=t-s.t0,Q_n=s.ben?c.hai:c,S=layCanh(c.sut15?sanSut15():Q_n.id,Q_n.b),D=KHO[Q_n.id];
 const coPhuDe=tl.phude.some(p=>p.t0<s.t1&&p.t1>s.t0);
 const P=Object.values(c.P).filter(p=>p.cho&&(!c.hai||p.ben===(s.ben||0))&&p.hien.some(([a,b])=>a<=t+.001&&b>t)),NOISE={};
 const dongNguoi=(L,o={})=>L.map(p=>{const q=dien_(p,t),d=dien(x=>dongTac15(nhipDien(s,L,p,x,q),p,x,s,L,q),t),v=VAI[p.vai]||VAI.nam;const cv_=q.vat&&q.vat(t),mk=(L=>{let r=0;for(const x of L){if(x[0]>t)break;r=x[1];}return r;});return{d,p,vai:Closet46.dress(p.vai,Q_n.id),do:cv_&&cv_.id,non:mk(p.nonT)>0?1:mk(p.nonT)<0?0:undefined,balo:BALO.has(gocCanh(Q_n.id))&&/^(nam|ban_nam|nu)$/.test(p.vai),mat:()=>matCua(p,t,q.noi(t).mo,mk(p.kinhT))};});
 const phep=(cam,L)=>{for(const n of L){const k=n.d.J&&tuThe(dien_(n.p,t),t).phep;if(!k)continue;const h=raNgoai(n.d,n.d.J[8]),q=pj(cam,h);g.save();g.globalCompositeOperation='screen';for(let i=0;i<26;i++){const R=sr(i+((t*2.2+i/26)|0)*41),w=(t*2.2+i/26)%1,a=R()*6.28,r=w*(120+R()*190),X=q[0]+Math.cos(a)*r,Y=q[1]+Math.sin(a)*r+w*w*90,z=(1-w)*20+3,G=g.createRadialGradient(X,Y,0,X,Y,z*2);G.addColorStop(0,'rgba(255,250,200,.95)');G.addColorStop(.3,'rgba(255,220,110,.6)');G.addColorStop(1,'rgba(255,190,60,0)');g.fillStyle=G;g.fillRect(X-z*2,Y-z*2,z*4,z*4);}g.restore();}};
 const nenMo=(m=16)=>{const cam={x:0,y:1.35,z:-1,f:1330,hor:930,...(D.cam||{})};veCanh(S,g,cam,[],t,{mo:m,giu:'nen'+s.ci});};
 if(s.panel22)Explain22.panel(g,s,t);
 else if(s.k==='sanPham'){
  veSanPham(g,s.sp,u,s.view213,mem(u/(s.t1-s.t0)));
  if(s.scent22)Explain22.bloom(g,s,t);
 }
 else if(s.k==='tia'||s.k==='xoay'){const M=s.k==='xoay'?['#2a1450','#4a2a8a','#7a4fd0','#f0b8ff','#1a0c38']:['#c8281e','#ff9a2e','#ffd24a','#fff0a8','#8a1420'];tia(g,W/2,H*.42,t,M,150,s.k==='xoay'?120:330);if(s.k==='tia'&&P.length){const L=dongNguoi(P.filter(p=>s.ai.includes(p.ten)).slice(0,1));for(const n of L){const z=1+.10*Math.exp(-u*7);n.d.vt=[0,n.d.vt[1],3];const cam={x:0,y:1.28,z:0,f:2250*z,hor:(coPhuDe?1160:800)+(1.5*n.d.sc-1.28)*750*z};KN.N.anh(KN.N.tS,aoCua(n.vai));g.drawImage(KN.N.ve(cam,n.d,n.mat(),{vien:8,khongBaLo:1,vai:VAI[n.vai],L:[-.35,.72,-.6],MS:[1,.98,.95],MB:[.95,.85,1],RIM:[1,.9,.5]}),0,0);Continuity213.wear(g,cam,[n],t);if((VAI[n.vai]||{}).mu)veMu(null,g,cam,n,{MS:[1,.98,.95],MB:[.95,.85,1]},{vien:8});}}else{const z=1+.5*Math.exp(-u*9);chuTo(g,s.chu||'',W/2,H*(coPhuDe?.61:.44),120*z,'#fff3c8',W-150);}}
 else if(s.k==='hinh'){nenMo(18);g.save();g.fillStyle='rgba(24,12,52,.38)';g.fillRect(0,0,W,H);if(coPhuDe)g.translate(0,386);const k=1-Math.exp(-u*9)*Math.cos(u*17);const G=g.createRadialGradient(W/2,800,30,W/2,800,620);G.addColorStop(0,'rgba(255,240,190,.55)');G.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=G;g.fillRect(0,0,W,H);g.save();g.translate(W/2,800+Math.sin(t*1.6)*9);g.rotate(Math.sin(t*1.1)*.025);g.scale(1.55*k,1.55*k);if(s.msg42)Cuts42.message(g,u);else if(!s.vat)DO_VAT.DO[s.hinh](g,s.chu||'',u);g.restore();if(s.vat){const V=KN.V||(KN.V=new VeVat(KN.N)),v=V.luoi(s.vat);let a=[1e9,1e9],b=[-1e9,-1e9];for(let i=0;i<v.length;i+=12)for(let j=0;j<2;j++){a[j]=Math.min(a[j],v[i+j]);b[j]=Math.max(b[j],v[i+j]);}const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2,q=1.15/Math.max(b[0]-a[0],b[1]-a[1])*k,an=-.45+.35*Math.sin(t*1.1),c1=Math.cos(an),s1=Math.sin(an),R=p=>[p[0]*c1+p[2]*s1,p[1],-p[0]*s1+p[2]*c1],f=p=>{const r=R([(p[0]-cx)*q,(p[1]-cy)*q,p[2]*q]);return[r[0],r[1]+.015*Math.sin(t*2),r[2]];},r=V.ve({x:0,y:.35,z:-3,f:1900,hor:560},v,f,R,{vien:7,B:{MS:[1,1,.97],MB:[.86,.86,1]}});if(r)g.drawImage(r,0,0);if(s.chu)chuVien(g,s.chu,W/2,1270,74,'#ffe27a');}g.restore();}
 else if(s.k==='bang'){nenMo(18);g.save();if(coPhuDe){g.translate(W*.06,522);g.scale(.88,.88)}bangTien(g,s.b,t,s.dau,u);g.restore();}
 else if(s.act212&&P.some(p=>p.ten===s.act212.who)){
  Acting212.render(S,g,t,s,dongNguoi(P.filter(p=>p.ten===s.act212.who))[0]);
 }
 else{const cam=mayQuay(s,c,D,s.k==='rong'?P:P.length?P:[],t),L=dongNguoi(P);
  // Chừa chỗ cho phụ đề trên đầu suốt góc quay, kể cả khi ngắt lời.
  if(coPhuDe&&P.length)cam.hor+=s.k==='can'?418:s.k==='trung'?383:s.k==='nhom'?340:178;
  g.save();khungDong(g,s,t,P);
  veCanh(S,g,cam,L,t,{mo:s.k==='can'?7:s.k==='trung'?2.5:0,vien:s.k==='can'?6.5:5,giu:cam.tinh?'s'+s.i+'_'+(s.k==='can'?0:Math.floor(u*(D.ngoaiTroi?8:3))):undefined});if(c.sut15)veSut15(S,g,cam,c,t);phep(cam,L);if(s.style20)Motion20.draw(g,cam,L,t);Continuity213.wear(g,cam,L,t);if(s.odor22)Explain22.odor(g,cam,L,s,t);if(s.beat21==='shock')Director21.sweat(g,cam,L,s,t);g.restore();}
 if(!s.panel22&&s.k!=='sanPham'){if(S.b==='dem'||D.toi)phuDem(g);else phu(g);}
 const insert21=tl.inserts21?.find(a=>a.start<=t&&t<a.stop);
 if(insert21)Director21.insert(g,insert21,t);
 if(s.k==='demSo')chuVien(g,String(Math.max(1,s.n-Math.floor(u/.8))),W/2,620,245,'#ffda62');
 if(s.k==='ket'){g.fillStyle='rgba(14,7,32,.55)';g.fillRect(0,0,W,H);const k=1-Math.exp(-u*8)*Math.cos(u*14);g.save();g.translate(W/2,820);g.scale(k,k);const L=s.s.length>1?s.s:[s.s[0]||'',''],A=L.slice(0,-1).flatMap(x=>goiDong(g,x,84,W-150));A.forEach((x,i)=>chuVien(g,x,0,(i-(A.length-1)/2)*108,84,'#ffe9a8'));if(L[L.length-1])goiDong(g,L[L.length-1],50,W-190).forEach((x,i)=>chuVien(g,x,0,(A.length+1)/2*108+28+i*64,50,'#fff'));g.restore();if(KB_.nguon)goiDong(g,KB_.nguon,30,W-160,500).forEach((x,i)=>chuVien(g,x,W/2,1700+i*40,30,'#e8e0f0'));}
 if(s.chu&&!['hinh','xoay','bang'].includes(s.k)){const k=1-Math.exp(-u*10)*Math.cos(u*16);g.save();g.translate(W/2,1500);g.scale(k,k);goiDong(g,s.chu,78,W-140).forEach((x,i,A)=>chuVien(g,x,0,(i-(A.length-1)/2)*98,78,'#ffe27a'));g.restore();}
 if(KB_.khung.length&&s.k!=='ket'){const K=KB_.khung;K.forEach((x,i)=>{let q=58;g.font=`900 ${q}px T`;const w=g.measureText(x).width;if(w>W-120)q*=(W-120)/w;chuVien(g,x,W/2,150+i*76,q,i?'#ffe27a':'#fff');});}
 const p=tl.phude.find(p=>t>=p.t0&&t<p.t1);if(p&&s.k!=='ket')vePhuDe(g,p,t);
 const dau=t-c.t0,cuoi=c.t1-t;if(s.ci&&!c.noi&&dau<.16)hopDen(g,1-dau/.16);if(!c.noiSau&&cuoi<.12)hopDen(g,1-cuoi/.12);if(tl.T-t<.45)hopDen(g,1-(tl.T-t)/.45);if(KN.N.g.isContextLost())throw Error('mất bộ vẽ 3D');return C;}
const chuVien=(g,s,x,y,co_,mau,d=900)=>{g.font=`${d} ${co_}px T`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=co_*.25;g.strokeStyle='#0e0826';g.strokeText(s,x,y);g.fillStyle=mau;g.fillText(s,x,y);};
const goiDong=(g,s,co_,rong,d=900)=>{g.font=`${d} ${co_}px T`;const R=[];let l='';for(const w of s.split(/\s+/)){const q=l?l+' '+w:w;if(l&&g.measureText(q).width>rong){R.push(l);l=w;}else l=q;}if(l)R.push(l);return R;};
const chuTo=(g,s,x,y,co_,mau,rong)=>{const L=goiDong(g,s,co_,rong);L.forEach((q,i)=>chuVien(g,q,x,y+(i-(L.length-1)/2)*co_*1.2,co_,mau));};
function bangTien(g,b,t,dau,u){const n=b.hang.length,h=Math.min(112,860/Math.max(1,n)),y0=Math.max(300,820-(n*h+230)/2),HH=n*h+210+(b.ghi?70:0),k=1-Math.exp(-Math.max(0,t-b.t)*9)*Math.cos(Math.max(0,t-b.t)*15);g.save();g.translate(W/2,y0+HH/2);g.scale(k,k);g.translate(-W/2,-y0-HH/2);g.fillStyle='rgba(10,5,30,.45)';g.beginPath();g.roundRect(84,y0+18,W-150,HH,34);g.fill();g.fillStyle='#fff8e8';g.strokeStyle='#1b1030';g.lineWidth=9;g.beginPath();g.roundRect(70,y0,W-140,HH,34);g.fill();g.stroke();g.save();g.clip();g.fillStyle='#e2483a';g.fillRect(70,y0,W-140,138);g.restore();g.stroke();let q=60;g.font=`900 ${q}px T`;const w=g.measureText(b.ten).width;if(w>W-230)q*=(W-230)/w;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.font=`900 ${q}px T`;g.fillText(b.ten,W/2,y0+72);
 b.hang.forEach(([a,v],i)=>{const t0=(b.hien||[])[i];if(t0===undefined||t<t0)return;const z=mem((t-t0)/.22),y=y0+138+h*(i+.5)+14,am_=/^\s*[-−–]/.test(v),cuoi=/còn lại|tổng/i.test(a);g.save();g.globalAlpha=z;g.translate((1-z)*-60,0);if(cuoi){g.fillStyle='#ffe28a';g.fillRect(88,y-h/2+6,W-176,h-12);}let s1=Math.min(44,h*.42);g.font=`700 ${s1}px T`;g.fillStyle='#2a1c38';g.textAlign='left';const rv=Math.min(52,h*.48);g.font=`900 ${rv}px T`;const wv=g.measureText(v).width;g.font=`700 ${s1}px T`;const wa=g.measureText(a).width,mx=W-260-wv;if(wa>mx){s1*=mx/wa;g.font=`700 ${s1}px T`;}g.fillText(a,108,y);g.textAlign='right';g.font=`900 ${rv}px T`;g.fillStyle=am_?'#d0342a':'#1f8a4c';g.fillText(v,W-108,y);g.restore();});if(b.ghi){g.font='600 30px T';g.textAlign='center';g.fillStyle='#7a6a80';let s=30;const w=g.measureText(b.ghi).width;if(w>W-220)g.font=`600 ${30*(W-220)/w}px T`;g.fillText(b.ghi,W/2,y0+HH-42);}g.restore();
 if(dau){const z=1+1.2*Math.exp(-u*11);g.save();g.translate(W/2,y0+HH*.62);g.rotate(-.14);g.scale(z,z);g.font='900 74px T';const w=g.measureText(dau.toUpperCase()).width,m=Math.min(1,(W-240)/w);g.scale(m,m);g.lineWidth=10;g.strokeStyle='#d0241c';g.fillStyle='rgba(255,245,235,.9)';g.beginPath();g.roundRect(-w/2-34,-66,w+68,132,18);g.fill();g.stroke();g.fillStyle='#d0241c';g.textAlign='center';g.textBaseline='middle';g.fillText(dau.toUpperCase(),0,4);g.restore();}}
// ảnh bìa: khung đẹp nhất + tên phim
// Variant numbers belong to the film list, never to the artwork.
function tenBiaPhim(kb){
 return kb.cut42||kb.look43!==undefined ? kb.ten.replace(/(?:\s*·\s*Bản\s+\d+)+\s*$/iu,'') : kb.ten;
}
function biaKB(){const tl=TL_,s=tl.shots.find(s=>s.k==='nhom'&&s.t1-s.t0>1)||tl.shots.find(s=>(s.k==='can'||s.k==='tia')&&s.t1-s.t0>.8)||tl.shots[0],k=KB_.khung,p=tl.phude;KB_.khung=[];tl.phude=[];const c=s.chu;s.chu=null;veKB(Math.min(s.t1-.2,(s.t0+s.t1)/2+.1));s.chu=c;KB_.khung=k;tl.phude=p;const g=G0,G=g.createLinearGradient(0,1080,0,1920);G.addColorStop(0,'rgba(12,5,30,0)');G.addColorStop(1,'rgba(12,5,30,.85)');g.fillStyle=G;g.fillRect(0,1080,W,840);let co_=124,L;do{L=goiDong(g,tenBiaPhim(KB_).toUpperCase(),co_,W-130);co_-=6;}while(L.length>4&&co_>60);L.forEach((x,i)=>chuVien(g,x,W/2,1610-(L.length-1-i)*co_*1.18,co_,i%2?'#ffe27a':'#fff'));return C;}

// V2.2. Track each cue on the audio clock, including random-access frame renders.
const Explain22=(()=>{
 const entry=/(?:bước|đi|chạy) (?:chân |thẳng )?vào(?! (?:đời|tuổi|năm|mùa|giai đoạn|trận|kỳ|cuộc|lòng))/u;
 function enter(x,N){
  const text=bo(x.hien||''),m=entry.exec(text);
  if(!m||phuDinh15(text.slice(0,m.index))||x.nguoi?.some(n=>n.cu15||n.do))return;
  const pre=text.slice(0,m.index);
  const named=N.filter(n=>coTu(pre,bo(n.ten))).sort((a,b)=>pre.lastIndexOf(bo(b.ten))-pre.lastIndexOf(bo(a.ten)));
  return (named[0]||(N.length===1?N[0]:null))?.ten;
 }
 const rooms=[
  ['Phòng ngủ',/phòng ngủ|đầu giường|phòng trọ/,'#eadfff'],
  ['Bàn làm việc',/bàn làm việc|văn phòng|bàn học/,'#d2eeff'],
  ['Tủ quần áo',/tủ đồ|tủ áo|tủ quần áo/,'#ffe4bf'],
  ['Phòng tắm',/phòng tắm|nhà tắm|nhà vệ sinh|\bwc\b/,'#c8f5ec'],
  ['Phòng khách',/phòng khách/,'#ffd6dc'],
  ['Nhà bếp',/nhà bếp|phòng bếp|gian bếp/,'#ffefbc']
 ];
 function plan(tl,lines,mode){
  const info=new Set(), explain=mode==='explainer';
  let product;
  for(const {x,v,d,ci} of lines){
   const c=tl.canh[ci],end=v+d;
   if(x.k!=='ke'||!x.hien||c.hai||c.sut15)continue;
   const text=bo(x.hien),shots=tl.shots.filter(s=>s.ci===ci&&s.t1>v+.001&&s.t0<end-.001);
   const sp=shots.find(s=>s.k==='sanPham')?.sp;
   if(sp)product=sp;
   const scent=/khuếch tán|tỏa hương|toả hương|lan tỏa|tinh dầu|sáp thơm/.test(text);
   const places=rooms.filter(r=>r[1].test(text)).slice(0,4);
   const chart=/biểu đồ.*mùi|(?:đè|lấn át|che|át) mùi.*(?:phút|lát)|mùi (?:cũ |hôi )?(?:quay|trở) lại/.test(text);
   const bad=/(?:mùi (?:hôi|đồ ăn|thức ăn|bò cay|mì|mồ hôi|khó chịu|ẩm|cũ|nồng)|hôi (?:quá|quần áo|rình|thối)|bịt mũi|nhăn mặt|quen mùi)/.exec(text);
   const smell=bad&&!phuDinh15(text.slice(0,bad.index))&&!/(khử|hết|loại bỏ|sạch|đánh bay|giảm) (?:được )?mùi/.test(text);
   const visible=Object.values(c.P).filter(p=>p.hien.some(([a,b])=>a<=v+.001&&b>v));
   const walking=visible.find(p=>p.di.some(a=>a.het&&a.t<=v+.01&&a.t+a.d>v));
   const actor=walking||visible.find(p=>coTu(text,bo(p.ten)))||visible[0];
   if(!shots.length)continue;
   if(!walking&&explain&&(places.length>=2||chart)&&!shots.some(s=>(s.act212&&!(chart&&s.act212.key==='turn'))||s.chu||s.k==='hinh')){
    const panel={start:shots[0].t0,end:shots.at(-1).t1,places:chart?[]:places,product};
    for(const s of shots){delete s.act212;s.panel22=panel}
    info.add(chart?'Biểu đồ mùi':'Chia '+places.length+' khung');continue;
   }
   if(sp||explain&&product&&scent&&!walking){
    for(const s of shots){
     if(!sp&&['rong','trung','can','nhom'].includes(s.k)&&!s.act212&&!s.chu){s.k='sanPham';s.sp=product}
     if(s.k==='sanPham'&&scent&&s.view213!=='mic'){s.scent22=true;info.add('Tỏa hương')}
    }
    continue;
   }
   if(!actor||shots.some(s=>s.act212||s.chu||!['rong','trung','can','nhom'].includes(s.k)))continue;
   const step=walking?.di.find(a=>a.het&&a.t<=v+.01&&a.t+a.d>v);
   const stop=shots.at(-1).t1,arrive=step?step.t+step.d:v;
   if(step){
    info.add(actor.ten+' bước vào');
    const cut=arrive+.08;
    for(const s of shots){
     if(s.t0<cut){
      s.k='rong';s.ai=[actor.ten];
      if(s.t1-cut>.62&&cut-s.t0>.38){
       const tail={...s,t0:cut,k:'can',style20:'story'};
       s.t1=cut;tl.shots.splice(tl.shots.indexOf(s)+1,0,tail);shots.push(tail);
      }
     }
    }
   }
   const nice=/(?:thơm|hương).*(?:dễ chịu|thư giãn)|thơm quá|thơm dịu/.test(text);
   if(!smell&&!nice)continue;
   if(smell){
    for(const s of shots)s.odor22={start:v,stop,who:actor.ten};
    info.add('Luồng mùi');
   }
   if(x.nguoi?.some(n=>n.cu15||n.do)||actor.props20?.some(a=>a.start<end&&a.stop>v))continue;
   const start=Math.max(arrive,v+Math.min(.32,d*.16));
   if(stop-start<.35)continue;
   (actor.mood22??=[]).push({start,stop,e:smell?'gian':'cuoi'});
   if(smell&&/bịt mũi|nhăn mặt|mùi hôi|hôi quá|mùi khó chịu/.test(text)){
    (actor.dien15??=[]).unshift({k:'nose22',start,stop});
    info.add(actor.ten+' bịt mũi');
   }
  }
  tl.info22=[...info];
 }
 function odor(g,cam,L,s,t){
  const a=s.odor22,n=L.find(n=>n.p.ten===a.who);
  if(!n)return;
  const [X,Y]=pj(cam,raNgoai(n.d,n.d.J[2]));
  const f=mem((t-a.start)/.55)*mem((a.stop-t)/.35);
  g.save();g.lineCap='round';
  for(let i=0;i<4;i++){
   const side=i%2?1:-1;
   g.beginPath();
   for(let j=0;j<=52;j++){
    const u=j/52,phase=9*u-4*t+i*1.6;
    const x=tr(side>0?W+70:-70,X+side*(105+48*(i>>1)),u)+38*Math.sin(phase);
    const y=tr(Y+440+(i>>1)*210,Y+30+(i>>1)*110,u)+58*Math.cos(phase);
    g.lineTo(x,y);
   }
   for(const [w,col,alpha] of [[96,'#b4c22e',.12],[46,'#d0df53',.22],[10,'#fff283',.62]]){
    g.globalAlpha=alpha*f;g.lineWidth=w;g.strokeStyle=col;g.stroke();
   }
  }
  g.restore();
 }
 function petals(g,x,y,u,k){
  g.save();g.translate(x,y);g.scale(k,k);
  for(let i=0;i<30;i++){
   const f=(u*.44+i*.618)%1,phase=2.13*i+f*3;
   g.save();g.globalAlpha=Math.sin(f*Math.PI);
   g.translate(Math.sin(phase)*(160+245*f),-f*505);
   g.rotate(phase+u);g.fillStyle=['#ec6894','#9e73da','#78b998','#ffc449'][i%4];
   g.beginPath();g.ellipse(0,0,9,21,0,0,Math.PI*2);g.fill();
   g.fillStyle='#fff';g.fillRect(-2,-14,4,17);g.restore();
  }
  g.restore();
 }
 function bloom(g,s,t){
  const im=anhSanPham.get(s.sp.id),u=t-s.t0;
  const top=1220-Math.min(820*im.height/im.width,778)*s.sp.size/200*(1-.09*Math.exp(-5*u));
  g.save();g.globalAlpha=.68+.16*Math.sin(4*u);
  const halo=g.createRadialGradient(540,top,0,540,top,340);
  halo.addColorStop(0,'#fff7af');halo.addColorStop(1,'#fff7af00');
  g.fillStyle=halo;g.fillRect(200,top-340,680,340);g.restore();
  petals(g,540,top,u,.89);
 }
 function panel(g,s,t){
  const {start,end,places,product}=s.panel22,u=t-start;
  const f=mem(u/Math.max(.3,(end-start)*.91));
  const box=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
  const label=(str,x,y,size,color='#172e40')=>{
   g.font='800 '+size+'px T, DejaVu Sans, sans-serif';g.textAlign='center';g.fillStyle=color;g.fillText(str,x,y);
  };
  g.save();box(0,0,W,H,0,'#112e38');
  if(!places.length){
   box(65,817,950,770,56,'#fff9ee');
   label('Mùi trong phòng',540,924,62);
   for(let i=0;i<5;i++)box(232,995+i*100,710,3,1,'#d7d9cd');
   label('Nồng',157,1009,34);label('Nhẹ',157,1409,34);
   label('Thời gian  →',584,1460,36);
   label('Minh họa diễn biến mùi',540,1640,38,'#dbf5ec');
   g.lineCap='round';g.lineWidth=16;g.strokeStyle='#da6841';g.beginPath();
   let x,y;
   for(let i=0;i<=120;i++){
    const w=f*i/120;x=232+710*w;y=1004+375*(mem((w-.08)/.33)-.95*mem((w-.55)/.41));g.lineTo(x,y);
   }
   g.stroke();box(x-23,y-23,46,46,23,'#bd4529');
  }else{
   const im=product&&anhSanPham.get(product.id);
   places.forEach((r,i)=>{
    const id=rooms.indexOf(r),row=i>>1;
    g.save();g.translate(46+500*(i%2)+(places.length===3&&i===2?250:0),places.length===2?948:820+row*505);
    g.globalAlpha=mem((u-.06*i)/.22);box(0,0,480,478,42,r[2]);
    label(r[0],240,74,39);
    const wood='#ad775b',ink='#324957';
    box(24,385,432,6,3,'#00000022');
    if(id===0||id===4){
     box(28,213,252,170,23,wood);box(40,241,226,106,16,'#fff');
     box(32,279,244,78,18,id?'#c97989':'#937ccf');
     box(64,229,102,46,19,'#f7f2ed');box(297,284,150,101,8,wood);
    }else if(id===1){
     box(36,151,213,122,10,ink);box(46,161,193,99,5,'#89bcc4');
     box(129,267,30,31,3,ink);box(24,298,425,24,6,wood);
     for(const x of [47,405])box(x,320,18,66,4,wood);
    }else if(id===2){
     box(35,111,410,277,11,wood);box(48,124,384,247,8,'#fff5df');
     box(52,144,372,7,3,ink);box(244,122,10,255,4,wood);box(249,295,185,14,4,wood);
     for(let j=0;j<3;j++){box(62+j*58,147,6,33,3,ink);box(51+j*58,174,65,164,17,['#498999','#fda269','#a66256'][j])}
    }else{
     box(44,116,172,135,40,id===3?'#8accc8':'#efb776');
     box(27,297,422,88,9,wood);box(20,282,436,22,7,'#fff');
     box(49,262,161,34,17,ink);box(86,224,13,46,5,ink);box(86,224,54,13,6,ink);
    }
    const x=id===2?347:367,y=[284,298,295,282,284,282][id];
    if(im){
     const k=Math.min(137/im.width,142/im.height);
     g.drawImage(im,x-k*im.width/2,y-k*im.height,k*im.width,k*im.height);
    }
    petals(g,x,y-(im?90:0),u+i,.21);g.restore();
   });
  }
  g.restore();
 }
 return {enter,plan,odor,panel,bloom};
})();

// Batch choices travel with the script. No random state in preview or render workers.
const Cast23=(()=>{
 const tag=/^#CAST23 (\d{1,8})[ \t]*\r?$/m;
 const palette=['#137e81','#e17144','#8970bf','#3c719b','#bc4268','#55864e','#daa239','#794e43','#49a69b','#b45539','#5959aa','#db7392','#38739c','#b4874e','#67395f','#68893d'];
 const hair=['#261d29','#68402b','#393349','#803e32','#2b2732','#513336'];
 const roles=/^(nam|ban_nam2?|nu|ban_nu2?|me|bo|ba|ong|be_gai|be_trai|co_hang_xom|chu_hang_xom)$/;
 const colors43=[['đen','#211d2a'],['nâu đồng','#9c4f31'],['xanh than','#2d4167'],['vàng mật ong','#d79a45'],['nâu hạt dẻ','#573237'],['tím khói','#685379'],['nâu đỏ','#88373e'],['xám khói','#69717e'],['nâu sẫm','#493028'],['đen xanh','#24494c']];
 const cuts43={0:'xù',1:'búi sau',3:'dài',4:'búi cao',5:'chải lệch',7:'đầu đinh'};
 function apply(kb,seed,descriptions){
  kb.cast23=[];
  for(const [j,[name,old]] of Object.entries(kb.vai).entries()){
   const b=VAI[old];if(!b)continue;
   const base=vaiGoc(old),desc=descriptions.get(bo(name))||'';
   const v={...b,tu:1,goc:base,goi:undefined,mat:{...b.mat}};
   // Preserve occupational uniforms, custom designs, age, voice and explicit clothing.
   const remix=kb.look43>0&&/^(nam|nu|ban_nam2?|ban_nu2?)$/.test(base)&&!b.mat?.gia&&!b.mu&&!b.non&&!b.rau&&!b.tap&&!b._troc;
   const i=(remix?kb.look43:seed)+7*j;
   const editable=remix||kb.look43===undefined&&roles.test(base)&&!b.mu&&!b.non&&!b.tu&&!/tóc|áo|đồng phục|hoodie|sơ mi|váy|quần|kính|mũ|nón|trắng|vàng|bạc/i.test(desc);
   if(editable){
    const color=palette[i%palette.length];
    const uniform=remix&&/đồng phục|sơ mi|áo|quần|váy|hoodie|giày|dép/.test(desc);
    if(!uniform){
    v.ao=doi2(color);v.co=doi2(nhat(color,.24));
    v.quan=doi2(['#2c3348','#61463c','#384b50','#413952','#37415e'][(i+j)%5]);
    }
    if(!b.mat?.gia&&!/^(ba|ong|me|bo|chu_hang_xom|co_hang_xom)$/.test(base)){
     v.toc=(b.nu?[3,1,4]:[0,5,7])[i%3];v.toc_=doi2(hair[i%hair.length]);
     if(remix){
      v.toc_=doi2(colors43[i%colors43.length][1]);
      v.bang=0;
     }
     if(!uniform){v.aoK=['tron','so_mi','ca_vat','tron'][i%4];v.taydai=i%2;}
     if(!remix||!/kính/.test(desc))v.mat.kinh=(remix?i%3===1:i%5===2)?1:0;
    }
   }
   if(editable&&!/giày|dép/.test(desc))v.giay=doi2(palette[(i+3)%palette.length]);
   v.id='tu_23_'+maBam(JSON.stringify(v));VAI[v.id]=v;kb.vai[name]=v.id;
   const look=remix?'Tóc '+cuts43[v.toc]+' '+colors43[i%colors43.length][0]+(v.mat.kinh?' · đeo kính':''):'';
   kb.cast23.push({name,look,shape:v.toc,hairColor:v.toc_?.[0],color:v.ao?.[0],fixed:!editable,signature:JSON.stringify([v.nu,v.toc,v.toc_,v.aoK,v.ao,v.quan,v.mat,v.mu])});
  }
  kb.seed23=seed;
 }
 function camera(tl,seed){
  let j=0;
  for(const s of tl.shots){
   if(!['trung','can','rong','nhom'].includes(s.k)||s.act212||s.hands20||s.sut15||s.panel22||s.chu||s.odor22)continue;
   const c=tl.canh[s.ci];
   if(c.hai||Object.values(c.P).some(p=>p.di.some(a=>a.t<s.t1&&a.t+a.d>s.t0)))continue;
   const n=seed+j++;
   if(s.k==='rong')s.x0=n%2?1:-1;
   if(s.k==='trung'||s.k==='can')s.move23=n%4;
  }
 }
 function infer(text){
  const t=bo(text);
  if(/ngoài sân|sân nhà|trước hiên/.test(t)&&!/(sân trường|sân bóng)/.test(t))return 'san_nha_que';
  if(/giặt (?:quần áo|đồ|áo)|máy giặt/.test(t))return 'phong_giat';
  if(/trên giường|lên giường|xem phim khuya/.test(t))return 'phong_tro';
  return null;
 }
 return {tag,apply,camera,infer};
})();

// V4.2. Rebuild the edit on speech timings, not on preview seconds.
const Cuts42=(()=>{
 // Keep internal poses out of the public cue dictionary.
 Object.defineProperty(CUCHI,'đọc gần',{value:u=>{
  const k=mem(u/.5),f=.023*Math.sin(8*u);
  return {P:[.09,.36+.14*k,.32,.9,-.5,-.1],T:[-.045,.33+.12*k+f,.32,-.9,-.5,-.1],hc:3,dau:[.2-.08*k,-.06,.06],than:[.10,0,0]};
 }});
 Object.defineProperty(CUCHI,'ngoảnh nhìn',{value:u=>({dau:[-.035,.53*Math.sin(Math.min(1,u/1.2)*4.1),.025],than:[.04,.18*mem(u/.5),0]})});
 // Move the grip with the prop, rather than animating a detached overlay.
 function grip(id,tay,t){
  const w=mem(t/.3),s=Math.sin(4.7*t);
  if(id==='choi'&&tay.P){
   tay.P[0]=.19+.19*s;tay.P[1]=-.006+.015*s*s;tay.P[2]=.28+.05*Math.cos(4.7*t);
  }
  if(id==='guong_tay'&&tay.P){
   tay.P[0]=.27-.12*w;tay.P[1]=.32+.27*w;tay.P[2]=.365;
  }
  if(id==='ao'&&tay.T&&tay.P)for(const hand of [tay.T,tay.P])hand[1]+=.09*w+.032*s;
  if(id==='khan'&&tay.P){tay.P[0]+=.1*s;tay.P[1]+=.035*Math.cos(t*4.7)}
 }
 const angles={can:'cận mặt',trung:'trung cảnh',rong:'toàn cảnh',nhom:'nhóm',hinh:'cận đồ vật'};
 const moods={shock:'ngac',smile:'cuoi',sad:'buon',cry:'khoc'};
 const gestures={
  shock:['che miệng','ngẩng đầu','gãi đầu','đưa tay','nhìn tay'],
  smile:['gật đầu','đưa tay','chống nạnh','ngẩng đầu','vỗ tay'],
  sad:['thở dài','ôm đầu','khoanh tay','che mặt','gãi đầu'],
  question:['suy nghĩ','gãi đầu','đưa tay','khoanh tay','chống nạnh'],
  greet:['vẫy tay','cúi chào','gật đầu','đưa tay','giơ tay'],
  neutral:['ngẩng đầu','đưa tay','ngoảnh nhìn','đút túi','khoanh tay'],
  clean:['lau mồ hôi','chống nạnh','thở dài','ngẩng đầu','gãi đầu'],
  phone:['ngoảnh nhìn','gãi đầu','che miệng','ngẩng đầu','gật đầu']
 };
 function intent(t,h){
  if(/không hề|chẳng hề|không cần|đừng|chưa hề/.test(t))return 'neutral';
  if(/tin nhắn|nhắn tin|đọc tin|xem điện thoại|lướt điện thoại/.test(t))return 'phone';
  if(/dọn phòng|dọn nhà|quét nhà|lau nhà|dọn dẹp/.test(t))return 'clean';
  if(/giật mình|bất ngờ|hoảng hốt|hết hồn/.test(t))return 'shock';
  if(/xin chào|tạm biệt/.test(t))return 'greet';
  if(/vui mừng|thích quá|mừng rỡ|phấn khích/.test(t))return 'smile';
  if(/thất vọng|chán nản|buồn bã/.test(t))return 'sad';
  if(/thắc mắc|phân vân|không hiểu|\?/.test(t))return 'question';
  return Object.hasOwn(moods,h)?(h==='cry'?'sad':h):'neutral';
 }
 function plan(tl,lines,kb){
  const {seed,level,hints}=kb.cut42,rows=tl.cuts42=[];
  let last='',previous='',lastItem='';
  for(const [j,{x,ci,v,d}] of lines.entries()){
   const end=v+d,c=tl.canh[ci];
   const A=tl.shots.filter(s=>s.ci===ci&&s.t0<end-.001&&s.t1>v+.001);
   const row={i:x.i,place:c.id,beats:[],fixed:true};rows.push(row);
   if(!A.length)continue;
   const a=A[0].t0,b=A.at(-1).t1;
   row.beats=A.map(s=>s.k==='sanPham'?'cận sản phẩm':s.act212?.key||angles[s.k]||s.k);
   if(c.hai||c.sut15||x.silent213||a<v-.55||b>end+1.25||A.some(s=>!['trung','can','rong','nhom'].includes(s.k)||s.act212||s.sut15||s.panel22||s.hands20||s.chu||s.odor22||s.focus3))continue;
   const actors=Object.values(c.P).filter(p=>p.cho&&p.hien.some(([l,r])=>l<=v+.01&&r>=end-.01));
   const [hint,index]=hints[x.i]||[];
   const text=x.hien.toLowerCase(),who=x.k==='noi'?x.ai:x.nguoi?.[0]?.ten;
   const p=actors.find(y=>y.ten===who)||actors.find(y=>coTu(text,y.ten.toLowerCase()))||actors.find(y=>y.ten===kb.canh[ci]?.ds[index])||actors.find(y=>A[0].ai?.includes(y.ten))||actors[0];
   if(!p||actors.some(y=>y.di.some(z=>z.t<end&&z.t+z.d>v)||y.props20?.some(z=>z.start<end&&z.stop>v)))continue;
   const current=p.ev.filter(e=>e.t>=a-.18&&e.t<end).flatMap(e=>e.cu).filter(z=>z!=='nói');
   const primary=current[0]||'',hold=p.vat.filter(z=>z[0]<=v+.1).at(-1)?.[1];
   const mode=primary==='xem điện thoại'?'phone':intent(text,hint);
   const phone=mode==='phone'&&(!primary||primary==='xem điện thoại')&&!hold;
   const n=(seed+3*j+parseInt(maBam(text),36))%30;
   const pick=n%5,span=b-a;
   let size=span>=3.05?3:span>=1.72?2:1;
   const extra=!!level&&!hold&&!/ngồi|quỳ|bê bát|gọi điện|ăn|làm việc|ôm$|chạy|^đi$/.test(primary)&&!p.ev.some(e=>e.t>v+.35&&e.t<end-.1&&e.cu.some(g=>g!=='nói'));
   const pool=gestures[mode];
   const reaction=pool.concat(gestures.neutral).slice(pick).find(z=>z!==last&&z!==primary);
   const frames=[['rong','trung','can'],['trung','can','rong'],['can','rong','trung'],['rong','can','trung'],['trung','rong','can']][pick].slice();
   if(hint==='wide'||hint==='close')frames[0]=hint==='wide'?'rong':'can';
   if(frames[0]===previous)frames[0]=['can','trung','rong'].find(z=>z!==previous&&z!==frames[1]);
   let item=-1;
   if(phone&&level&&size>1&&lastItem!=='phone'&&/tin nhắn|nhắn tin|đọc tin/.test(text))item=[0,1,-1,0,1][pick];
   if(phone&&level&&size===2&&item===1)item=0;
   if(phone&&level&&size===3){
    if(pick===0)frames[1]='trung';
    if(pick===3)frames[1]='rong';
   }
   lastItem=item>=0?'phone':'';
   const parts=[],beats=[];
   const cut=i=>a+span*(i===0?0:i===size?1:size===2?.47:i===1?.29:.65);
   const events=[];
   const read=phone&&level?(pick%2?'đọc gần':'xem điện thoại'):'';
   if(read){
    if(primary)for(const e of p.ev)if(e.t>=a-.18&&e.t<end)e.cu=e.cu.map(z=>z==='xem điện thoại'?read:z);

    if(!primary)events.push({t:a,cu:[read]});
    if(size===3&&item===-1)events.push({t:cut(1),cu:['đọc gần']});
   }
   // Reserve the hands until the reaction cut. Never replace an authored prop.
   let prop='';
   if(extra&&!primary&&size>1&&!p.vat.some(v=>v[0]>a&&v[0]<b)&&!/(không|chưa|đừng|chẳng|khỏi) (cần |phải )?(dọn|quét|soi|cầm)/.test(text)){
    if(mode==='clean')prop=/quét/.test(text)?'choi':['ao','choi','khan','ao','choi'][pick];
    if(/soi gương|nhìn vào gương/.test(text))prop='guong_tay';
    if(prop&&VAT[prop]){
     p.vat.push([a,prop,false,true,42],[cut(size-1)-.06,null]);p.vat.sort((l,r)=>l[0]-r[0]);
     frames[0]=prop==='choi'?'rong':'trung';
     if(size===3)frames[1]=prop==='choi'?'trung':pick%2?'can':'rong';
    }else prop='';
   }
   if(extra&&size>1&&reaction){
    const at=cut(size-1);
    events.push({t:at,cu:[reaction]});
    if(mode==='shock'||mode==='smile'||mode==='sad')p.mat.push([at,moods[mode]]);
    else if(phone&&/người yêu|crush/.test(text))p.mat.push([at,'cuoi']);
    if(p.mat.some(m=>m[0]===at)&&!p.mat.some(m=>m[0]>at&&m[0]<=b))p.mat.push([b-.02,'n']);
    last=reaction;
   }
   if(events.length){
    p.ev.push(...events,{t:b-.07,cu:[]});
    p.ev.sort((l,r)=>l.t-r.t);p.mat.sort((l,r)=>l[0]-r[0]);
   }
   for(let i=0;i<size;i++){
    const k=i===item?'hinh':frames[i];
    const s={...A[0],ci,t0:cut(i),t1:cut(i+1),k,co:k,ai:[p.ten],x0:n%2?1:-1,move23:(n+i)%4};
    if(i===item){s.hinh='điện thoại';s.msg42=true;beats.push('cận tin nhắn')}
    else{
     const cue=events.find(e=>Math.abs(e.t-s.t0)<.01)?.cu[0]||(prop?'cầm '+VAT[prop].ten:read||primary);
     beats.push(angles[k]+(cue?' · '+cue:''));
    }
    parts.push(s);previous=k;
   }
   row.who=p.ten;row.beats=beats;row.fixed=false;
   tl.shots.splice(tl.shots.indexOf(A[0]),A.length,...parts);
  }
  tl.shots.forEach((s,i)=>s.i=i);
 }
 function message(g,u){
  g.save();g.fillStyle='#183043';g.beginPath();g.roundRect(-111,-202,222,404,29);g.fill();
  g.fillStyle='#f4fbff';g.beginPath();g.roundRect(-101,-191,202,382,22);g.fill();
  g.fillStyle='#163648';g.font='bold 21px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('Tin nhắn',0,-132);
  for(let i=0;i<3;i++){
   g.fillStyle=i===2?'#00887c':'#d1e6ee';const y=-83+i*69;
   g.beginPath();g.roundRect(i===1?-55:-86,y,140,51,18);g.fill();
   g.fillStyle=i===2?'#ffffff':'#6994ac';
   for(let j=0;j<3;j++){g.beginPath();g.arc((i===1?14:-16)+(j-1)*17,y+26-(i===2?4*Math.sin(9*u-j):0),4,0,7);g.fill()}
  }
  g.restore();
 }
 return {plan,message,grip};
})();
