const listacarro = document.getElementById('listacarro')
const totalTexto = document.getElementById('total')
const botonVaciar = document.getElementById('btnVaciar')

let total = 0;

function actualizarTotal(){
    totalTexto.textContent = total.toFixed(2)
}

function agregarAlcarro(nombre,precio){

    const elemento = document.createElement('li')
    elemento.classList.add('item-carro')

    const descripcion = document.createElement('span')
    descripcion.textContent = `${nombre} - $${precio.toFixed(2)}`

    const botonQuitar = document.createElement('button')
    botonQuitar.textContent = 'Quitar'
    botonQuitar.classList.add('btnVaciar')

    botonQuitar.addEventListener('click' ,function(){
        total = Number((total-precio).toFixed(2))
        elemento.remove()
        actualizarTotal()
    })

    elemento.append(descripcion,botonQuitar)
    listacarro.append(elemento)

    total = Number((total+precio).toFixed(2))
    actualizarTotal()

}

document.getElementById('btnMY-TH').addEventListener('click',function(){
    agregarAlcarro('Kamen rider MY-TH',25.30)
})

document.getElementById('btnOmegahorn').addEventListener('click',function(){
    agregarAlcarro('Omegahorn',22.15)
})

document.getElementById('btnGavan').addEventListener('click',function(){
    agregarAlcarro('Gavan Infinity',24.02)
})

botonVaciar.addEventListener('click',function(){
    listacarro.replaceChildren()
    total = 0
    actualizarTotal()
})