document.getElementById('btn-add-name').addEventListener('click', function(){
    const name = document.getElementById('input-title')
    const addNew = document.getElementById('add-new')
    const newNm = name.value
    const p = document.createElement('p')
    p.innerText = newNm
    addNew.appendChild(p)
    name.value = '';
})