const KEY='openroad-save';
export function load():Record<string,any>{try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}}
export function save(data:object){try{localStorage.setItem(KEY,JSON.stringify(data))}catch{/* storage blocked */}}
