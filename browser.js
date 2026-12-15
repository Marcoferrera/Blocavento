async function api(path,obj={}){
 const key='mirandaarq.rc1'
 const state=JSON.parse(localStorage.getItem(key)||'{"rows":[],"history":{},"courses":{}}')
 if(path==='itens')return state.rows
 if(path==='encerrar')return {}
 if(path==='historico')return state.history[obj.id]||[]
 if(path==='curso'){
  if('progress' in obj){
   state.courses[obj.id]=obj.progress
   localStorage.setItem(key,JSON.stringify(state))
  }
  return state.courses[obj.id]||null
 }
 if(!['salvar','restaurar'].includes(path))throw Error('Operação desconhecida')
 const row=path==='restaurar'?obj[0]:obj
 if(!/^[a-f0-9-]{36}$/i.test(row.id))throw Error('Identificador inválido')
 const old=state.rows.find(x=>x.id===row.id)
 if(old&&(path==='restaurar'||old.rev!==row.rev))throw Error('Conflito entre versões. Salve o editável.')
 if(old&&old.kind==='Projeto')state.history[row.id]=[old.data,...(state.history[row.id]||[])].slice(0,3)
 const rev=(old?.rev||0)+1
 state.rows=[{...row,rev},...state.rows.filter(x=>x.id!==row.id)]
 try{localStorage.setItem(key,JSON.stringify(state))}
 catch{throw Error('Sem espaço local. Salve o editável e use a edição SQLite.')}
 return {rev}
}
