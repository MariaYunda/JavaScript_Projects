let addForm = document.forms['add-form']

addForm.addEventListener('submit', formHandler)

function formHandler(e) {
    e.preventDefault()

    let name = addForm['product-name'].value
    let price = addForm['product-price'].value
    let cpu = addForm['cpu-model'].value
    let memory = addForm['hard-disk-size'].value
    let year = addForm['product-year'].value

    let product = {
        name,
        data: {
            year,
            price,
            cpu,
            memory
        }
    }
    
    addProduct(product)
    addForm.reset()
}

function addProduct(p) {
    let products = JSON.parse(localStorage.getItem("products")) || []
    products.push(p)
    localStorage.setItem('products', JSON.stringify(products))
}