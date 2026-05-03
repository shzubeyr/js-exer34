const lists = document.querySelector('#list');

function addNewItem(){

    const newItem = document.createElement('li');
    lists.textContent = 'New Item';
    lists.appendChild(newItem);

}

function removeNewItem(){
    if(list.lastChild){
        list.removeChild(list.lastChild)
    }else{
        alert("Nagu kala wad sxpow!")
    }
}