const form = document.querySelector('#setup')
const list = document.querySelector('#links')
const fields = members.map((member,i)=>{
  const input = document.createElement('input')
  input.placeholder = 'สมาชิกคนที่ '+(i+1)
  input.setAttribute('aria-label',input.placeholder)
  input.value = member
  input.addEventListener('input',render)
  form.append(input)
  return input
})
const save = document.createElement('button')
save.textContent = 'ดาวน์โหลด team.js'
form.append(save)

function destination(value){
  const match = /^([a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?)(?:\/([a-z0-9_.-]+))?$/i.exec(value.trim())
  if(!match || ['.','..'].includes(match[2])) return null
  const [,user,repo='Firewall'] = match
  const host = user.toLowerCase()+'.github.io'
  const path = repo.toLowerCase()===host ? '/' : '/'+repo+'/'
  return {user,profile:'https://github.com/'+user,page:'https://'+host+path}
}
function render(){
  list.replaceChildren()
  fields.forEach((field,i)=>{
    const row = document.createElement('section')
    const target = destination(field.value)
    field.setCustomValidity(field.value.trim() && !target ? 'ใช้รูปแบบ username หรือ username/repo' : '')
    if(!field.value.trim()) return; row.textContent = '0'+(i+1)+'　'+(target?'@'+target.user:field.validationMessage || 'รอชื่อ GitHub')
    if(target){
      for(const [label,url] of [['GitHub',target.profile],['เว็บไซต์ ↗',target.page]]){
        const link = document.createElement('a')
        if(url===location.href) continue; link.textContent = label
        link.href = url
        row.append(link)
      }
    }
    list.append(row)
  })
  save.disabled = !fields.some(field=>destination(field.value))
}
form.onsubmit = event=>{
  event.preventDefault()
  const data = fields.map(field=>field.value.trim())
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob(['const members = '+JSON.stringify(data)],{type:'text/javascript'}))
  link.download = 'team.js'
  link.click()
  setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
render()

