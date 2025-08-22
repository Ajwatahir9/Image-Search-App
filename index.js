const accessKey = "2HcDFS9k5HxM0-ms6P_FNWsFEc7ueXKAbHZtuWTImjY";
const form = document.querySelector("form");
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");
const imageResults = document.getElementById("image-results");
const showMore= document.getElementById("show-btn");

let inputData = "";
let page =1 ;
 async function searchImages(){
    inputData= searchInput.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    console.log(url);
    const response = await fetch(url);
    const data = await response.json();
  
    if(page ===1){
        imageResults.innerHTML="";

    }
    const results = data.results;
    results.map((result)=>{
    const imageWrapper = document.createElement("div");
    imageWrapper.classList.add("image-result")
    const image = document.createElement("img");
    image.src = result.urls.small;
    image.alt = result.alt_description;
    const imageLink = document.createElement("a");
    imageLink.href = result.links.html;
    imageLink.target = "_blank";
    imageLink.textContent = result.alt_description;

    imageWrapper.appendChild(image);
    imageWrapper.appendChild(imageLink);
    imageResults.appendChild(imageWrapper);

      })
     if (results.length > 0) {
    showMore.style.display = "block";
  }
}

    


form.addEventListener("submit",function(e){
    e.preventDefault();
    page=1;
   searchImages();
    

})

showMore.addEventListener("click", function () {
  page++;
  searchImages();
});
