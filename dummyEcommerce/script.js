
function bodyLoad(){
    loadCategories();
    loadProducts("https://dummyjson.com/product");
    GetCardCount();
}


function loadCategories(){
    fetch("https://dummyjson.com/products/categories")
    .then(function(response){
        return response.json();
    })
    .then(function(Categoriesdata){
        Categoriesdata.unshift({name:"All", slug:"all"});
        Categoriesdata.map((data)=>{
            var option = document.createElement("option");
            option.text = data.name;
            option.value = data.slug;
            
            document.getElementById("lblCategory").appendChild(option);
        })
    })
}

function loadProducts(url){
    document.getElementById("productBox").innerHTML ="";
    fetch(url)
    .then(function(products){
        return products.json();
    })
    .then(function(product){
        product.products.map((data)=>{
            var div = document.createElement("div");
            div.className = "card";
            div.style.width="350px";

            div.innerHTML = 
            `
            <img class="card-img-top" style="height: 150px; object-fit: contains;" src= '${data.thumbnail}' alt="img" />
            <div class="card-header" style="height:50px;">
                <span class="fw-bold">Price: ${data.price}₹ </span>
            </div>
            <div class="card-body">
                <div class="fs-5">${data.title} </div>
                <div class="fw-bold">Category: ${data.category} </div>
            </div>
            <div class="card-footer p-0"> 
                <button class="btn btn-warning w-100" onclick="AddCart(${data.id})"  >Add to Cart</button>
            </div>
            `

            document.getElementById("productBox").append(div);
        })
    })
}


function filterProduct(){
    var option = document.getElementById("lblCategory").value;
    if(option === "all"){
        loadProducts(`https://dummyjson.com/products`);
    }else{
        loadProducts(`https://dummyjson.com/products/category/${option}`);
    }
}

function searchCategory(){
    var search = document.getElementById("lblSearch").value;
    if(search !=""){
        loadProducts(`https://dummyjson.com/products/category/${search}`);
    }else if(search == null){
        alert("Enter valid category!!");
    }
    else{
        loadProducts(`https://dummyjson.com/products`);
    }
} 

var CardItems=[];
function GetCardCount(){
    document.getElementById("lblCount").textContent = CardItems.length;
}

function AddCart(id){
    fetch(`https://dummyjson.com/products/${id}`)
    .then(function(product){
        return product.json();
    })
    .then(function(data){
        CardItems.push(data);
        alert(`${data.title}\nAdded to Cart`);
        GetCardCount();
    })
}

function showCart(){
    document.querySelector("tbody").innerHTML = "";
    CardItems.map((item)=>{
        var tr = document.createElement("tr");
        var tTitle = document.createElement("td");
        var tPrice = document.createElement("td");
        var tPreview = document.createElement("td");

        tTitle.textContent = item.title;
        tPrice.textContent = item.price;
        tPreview.innerHTML = `<img width="50" height="50" src=${item.thumbnail} />`;

        tr.appendChild(tTitle);
        tr.appendChild(tPrice);
        tr.appendChild(tPreview);

        document.querySelector("tbody").appendChild(tr);
    })

}