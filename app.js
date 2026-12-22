const group=(el,items,show,initial=0)=>{
 const select=index=>{items.forEach((b,i)=>b.setAttribute('aria-pressed',String(index===i)));show(index)};
 items.forEach((b,i)=>b.addEventListener('click',()=>select(i)));
 el.hidden=false;
 select(initial);
};
const filters=document.querySelector('.filters');
const buttons=[...filters.querySelectorAll('button')];
group(filters,buttons,index=>{
 const kind=buttons[index].dataset.filter;
 document.querySelectorAll('#projects article').forEach(a=>a.hidden=kind!=='all'&&a.dataset.kind!==kind)
});
const stages=document.querySelector('.steps');
const panels=[...document.querySelectorAll('#panels section')];
const stepButtons=panels.map((p,i)=>{
 const b=document.createElement('button');
 b.textContent=p.dataset.step;
 p.id='phase-'+i;
 b.setAttribute('aria-controls',p.id);
 stages.append(b);
 return b;
});
group(stages,stepButtons,index=>panels.forEach((p,i)=>p.hidden=i!==index));
const demo=document.querySelector('.demo');
group(demo,[...demo.querySelectorAll('button')],guard=>{
 const state={qty:0,version:0};
 const a={...state},b={...state};
 function submit(snapshot,amount){
  const conflict=guard&&snapshot.version!==state.version;
  state.qty=(conflict?state.qty:snapshot.qty)+amount;
  state.version++;
  return conflict
 }
 submit(a,3);
 const retried=submit(b,2);
 const out=demo.querySelector('output'),title=document.createElement('strong');
 title.textContent='订单汇总 '+state.qty+' 件　·　明细合计 5 件';
 out.replaceChildren(title,document.createTextNode(retried?'乙提交时发现版本已变化，按最新数量重新计算，保留甲已提交的 3 件。':'乙仍按最初读到的 0 件计算，写入 2 件，覆盖了甲的 3 件。'));
},1);
