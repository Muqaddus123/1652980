$(document).ready(function(){

     function loadpage(page){
        $.ajax({
            url : page + '.html',
            success : function (data){
            $('#content').html(data)
            if(page == 'home'){
                datafetching();
            }
            }
        })
     }

     $("#home").click(function(e){
        e.preventDefault();
        loadpage('home')
     })

      $("#about").click(function(e){
        e.preventDefault();
        loadpage('about')
     })

      $("#contact").click(function(e){
        e.preventDefault();
        loadpage('contact')
     })

      $("#service").click(function(e){
        e.preventDefault();
        loadpage('service')
     })

      $("#gallery").click(function(e){
        e.preventDefault();
        loadpage('gallery')
     })
     
     loadpage('home')

    //  data fetching
    function datafetching() {
        $.ajax({
            url : 'data.json',
            type : 'get',
            success : function(user) {
                let mythml = "";

                user.forEach(users =>{
                    mythml += `
                      
            <div class="col-3">
                <div class="card" style="width: 18rem;">
  <img src="${users.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${users.name}</h5>
     <h5 class="card-title">${users.price}</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary view" data-id="${users.id}">view Details</a>
  </div>
  </div>
  </div>
  
                    `
                })
                $("#myrow").html(mythml)
            }
        })
    }

    datafetching()

})