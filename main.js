let pName = document.getElementById("productName");
let pPrice = document.getElementById("productPrice");
let pCtegory = document.getElementById("productCategory");
let pDescription = document.getElementById("productDesc");
let mainBtn = document.getElementById("addBtn");
let productsContainer;
let mode = -1;
if (localStorage.getItem("products") == null) {
  productsContainer = [];
} else {
  productsContainer = JSON.parse(localStorage.getItem("products"));
  displayProduct(productsContainer);
}

mainBtn.addEventListener("click", function () {
  addProduct();
});

function addProduct() {
  if ((mainBtn.innerHTML = "add product")) {
    let product = {
      Name: pName.value,
      Price: pPrice.value,
      Categ: pCtegory.value,
      Desc: pDescription.value,
    };
    if (mode > -1) {
      productsContainer[mode] = product;
      mode = -1;
    } else {
      productsContainer.push(product);
    }

    localStorage.setItem("products", JSON.stringify(productsContainer));
    displayProduct(productsContainer);
    clearForm();
  } else {
  }
}

function displayProduct(productsList) {
  let cartoona = ``;
  for (let i = 0; i < productsList.length; i++) {
    cartoona += ` <tr>
                    <td>${i}</td>
                    <td>${productsList[i].Name}</td>
                    <td>${productsList[i].Price}</td>
                    <td>${productsList[i].Categ}</td>
                    <td>${productsList[i].Desc}</td>
                    <td><button onclick="editOneProduct(${i})" class="btn btn-warning">update</button></td>
                    <td><button onclick="deleteProduct(${i})" class="btn btn-danger">delete</button></td>
                </tr>`;
  }
  document.getElementById("tableRow").innerHTML = cartoona;
}
displayProduct(productsContainer);

function clearForm() {
  pName.value = "";
  pPrice.value = "";
  pCtegory.value = "";
  pDescription.value = "";
}

function deleteProduct(productIndex) {
  productsContainer.splice(productIndex, 1);
  localStorage.setItem("products", JSON.stringify(productsContainer));
  displayProduct(productsContainer);
}

function searchProduct(term) {
  let searchProduct = [];
  for (let i = 0; i < productsContainer.length; i++) {
    if (
      productsContainer[i].Name.toLowerCase().includes(term.toLowerCase()) ==
      true
    ) {
      searchProduct.push(productsContainer[i]);
    }
  }
  displayProduct(searchProduct);
}
function editOneProduct(i) {
  pName.value = productsContainer[i].Name;
  pPrice.value = productsContainer[i].Price;
  pCtegory.value = productsContainer[i].Categ;
  pDescription.value = productsContainer[i].Desc;
  mode = i;
}
