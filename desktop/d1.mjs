import {DatabaseSync} from "node:sqlite"
import {readFileSync} from "node:fs"
import {onRequestGet} from "./checkD1/functions/api/catalogo.js"
import assert from "node:assert/strict"
const db=new DatabaseSync(":memory:")
const sql=readFileSync("checkD1/catalogo.sql","utf8")
db.exec(sql);db.exec(sql)
const env={DB:{prepare:q=>({all:()=>({results:db.prepare(q).all()})})}}
const result=await onRequestGet({env})
assert.deepEqual(await result.json(),[{nome:"Pão d'água",centavos:1599,disponivel:1}])
assert.equal((await onRequestGet({env:{}})).status,503)
console.log("API OK")
