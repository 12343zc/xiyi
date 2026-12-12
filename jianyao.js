// 见爻 · 每日一签。数据内置，按设备日期更新。
const cards=[["乾为天", "天行不息，自强不息", 63, "乾宫 · 本宫卦"], ["坤为地", "大地承载，以厚德容物", 0, "坤宫 · 本宫卦"], ["水雷屯", "万事初生，艰难起步", 17, "坎宫 · 二世卦"], ["山水蒙", "山下出泉，启蒙求教", 34, "离宫 · 四世卦"], ["水天需", "云聚未雨，耐心等待", 23, "坤宫 · 游魂卦"], ["天水讼", "意见相争，及早止讼", 58, "离宫 · 游魂卦"], ["地水师", "聚众成师，重在纪律", 2, "坎宫 · 归魂卦"], ["水地比", "亲近互助，选择良伴", 16, "坤宫 · 归魂卦"], ["风天小畜", "积小成多，蓄力待时", 55, "巽宫 · 一世卦"], ["天泽履", "如履虎尾，谨慎行事", 59, "艮宫 · 五世卦"], ["地天泰", "天地交感，上下相通", 7, "坤宫 · 三世卦"], ["天地否", "天地不交，沟通受阻", 56, "乾宫 · 三世卦"], ["天火同人", "求同存异，与人协作", 61, "离宫 · 归魂卦"], ["火天大有", "所有丰厚，善用资源", 47, "乾宫 · 归魂卦"], ["地山谦", "山藏地下，有才不傲", 4, "兑宫 · 五世卦"], ["雷地豫", "雷出地奋，欢欣振作", 8, "震宫 · 一世卦"], ["泽雷随", "顺势而行，择善而从", 25, "震宫 · 归魂卦"], ["山风蛊", "积弊已久，着手整治", 38, "巽宫 · 归魂卦"], ["地泽临", "亲临其境，关照众人", 3, "坤宫 · 二世卦"], ["风地观", "风行地上，观察省思", 48, "乾宫 · 四世卦"], ["火雷噬嗑", "咬断阻隔，明辨是非", 41, "巽宫 · 五世卦"], ["山火贲", "文饰有度，保留本真", 37, "艮宫 · 一世卦"], ["山地剥", "层层剥落，守护根基", 32, "乾宫 · 五世卦"], ["地雷复", "一阳来复，重新出发", 1, "坤宫 · 一世卦"], ["天雷无妄", "行事真诚，不存妄念", 57, "巽宫 · 四世卦"], ["山天大畜", "蓄积才德，约束力量", 39, "艮宫 · 二世卦"], ["山雷颐", "养身养德，慎言节食", 33, "巽宫 · 游魂卦"], ["泽风大过", "栋梁受压，负担过重", 30, "震宫 · 游魂卦"], ["坎为水", "重重险阻，守信前行", 18, "坎宫 · 本宫卦"], ["离为火", "光明相继，依附得当", 45, "离宫 · 本宫卦"], ["泽山咸", "彼此感应，心意相通", 28, "兑宫 · 三世卦"], ["雷风恒", "持之以恒，守住方向", 14, "震宫 · 三世卦"], ["天山遁", "时机不利，适时退避", 60, "乾宫 · 二世卦"], ["雷天大壮", "力量强盛，守正慎用", 15, "坤宫 · 四世卦"], ["火地晋", "日出地上，逐步进展", 40, "乾宫 · 游魂卦"], ["地火明夷", "光入地下，收敛锋芒", 5, "坎宫 · 游魂卦"], ["风火家人", "各尽其责，和睦齐家", 53, "巽宫 · 二世卦"], ["火泽睽", "志趣相异，尊重差别", 43, "艮宫 · 四世卦"], ["水山蹇", "前有险阻，反省求助", 20, "兑宫 · 四世卦"], ["雷水解", "雷雨交作，困局消解", 10, "震宫 · 二世卦"], ["山泽损", "有所减省，取舍有度", 35, "艮宫 · 三世卦"], ["风雷益", "互相增益，见善则学", 49, "巽宫 · 三世卦"], ["泽天夬", "果断决断，公开说明", 31, "坤宫 · 五世卦"], ["天风姤", "不期而遇，留意初兆", 62, "乾宫 · 一世卦"], ["泽地萃", "众人聚集，凝聚共识", 24, "兑宫 · 二世卦"], ["地风升", "木从地生，积小而高", 6, "震宫 · 四世卦"], ["泽水困", "泽中无水，困中守志", 26, "兑宫 · 一世卦"], ["水风井", "井水养人，维护源泉", 22, "震宫 · 五世卦"], ["泽火革", "旧制不合，适时变革", 29, "坎宫 · 四世卦"], ["火风鼎", "鼎中烹饪，化旧为新", 46, "离宫 · 二世卦"], ["震为雷", "雷声接连，惊而能定", 9, "震宫 · 本宫卦"], ["艮为山", "两山相重，知止能静", 36, "艮宫 · 本宫卦"], ["风山渐", "山上有木，循序渐进", 52, "艮宫 · 归魂卦"], ["雷泽归妹", "婚嫁结亲，慎思始终", 11, "兑宫 · 归魂卦"], ["雷火丰", "盛极之时，预想变化", 13, "坎宫 · 五世卦"], ["火山旅", "在外作客，谨慎自持", 44, "离宫 · 一世卦"], ["巽为风", "风随风至，柔和深入", 54, "巽宫 · 本宫卦"], ["兑为泽", "两泽相连，喜悦交流", 27, "兑宫 · 本宫卦"], ["风水涣", "风吹水散，消除隔阂", 50, "离宫 · 五世卦"], ["水泽节", "泽容有限，节制有度", 19, "坎宫 · 一世卦"], ["风泽中孚", "内心诚信，取信于人", 51, "艮宫 · 游魂卦"], ["雷山小过", "小事稍过，宜低宜谨", 12, "兑宫 · 游魂卦"], ["水火既济", "事情已成，仍防变故", 21, "坎宫 · 三世卦"], ["火水未济", "尚未完成，慎行到底", 42, "离宫 · 三世卦"]]
function dayNumber(t){
 return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())/86400000
}
function pickDay(t){
 const n=dayNumber(t),cycle=Math.floor(n/64)
 let x=(n&63)
 // A permutation of 0..63 per cycle. Keep consecutive cycles disjoint at their boundary.
 x=(x*37+13)&63
 x^=x>>3
 return (x*23+cycle)&63
}

const now=new Date(),entry=cards[pickDay(now)]
const [name,idea,v,house]=entry
const w=new ListWidget()
const small=config.widgetFamily==='small'
w.backgroundColor=new Color('#ffffff')
w.setPadding(13,15,13,15)
w.url='https://12343zc.github.io/xiyi/?from=widget#today'
const top=w.addStack()
top.centerAlignContent()
function label(parent,str,size,color,heavy=false){
 const a=parent.addText(str)
 a.font=heavy?Font.semiboldSystemFont(size):Font.systemFont(size)
 a.textColor=new Color(color)
 a.minimumScaleFactor=0.72
 a.lineLimit=1
 return a
}
label(top,'见爻',12,'#836840',true)
top.addSpacer()
label(top,(now.getMonth()+1)+' 月 '+now.getDate()+' 日',11,'#706a63')
w.addSpacer()
const mid=w.addStack()
mid.centerAlignContent()
const diagram=new DrawContext()
diagram.size=new Size(72,60)
diagram.opaque=false
diagram.respectScreenScale=true
diagram.setFillColor(new Color('#242321'))
for(let j=0;j<6;j++){
 const y=j*10+(j>2?3:0)
 if(v&(1<<(5-j)))diagram.fillRect(new Rect(0,y,72,6))
 else for(const left of [0,42])diagram.fillRect(new Rect(left,y,30,6))
}
const glyph=mid.addImage(diagram.getImage())
glyph.imageSize=small?new Size(37,31):new Size(62,52)
mid.addSpacer(small?8:18)
const col=mid.addStack()
col.layoutVertically()
label(col,name,small?17:24,'#242321',true)
col.addSpacer(3)
label(col,house,small?10:12,'#836840')
w.addSpacer()
const hint=label(w,idea,small?13:16,'#403e38')
hint.lineLimit=2
w.refreshAfterDate=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,0,1)
Script.setWidget(w)
if(!config.runsInWidget)await w.presentMedium()
Script.complete()
