







function fetchProdId(){
    // API CALL >> async js (noon-blocking)
    setTimeout(() => {
        let err = Math.random() < 0.5 ? true : false;
        if(!err){
            cl(`Product ID Fetch Successfully!!!`)
            fetchProdById();
        }else{
            cl(`Something went wrong while fetching the Product ID!!!`)
        }
    }, 900)
}  

function fetchProdById(){
    // API Call >> Async js(non-blocking)
    setTimeout(() => {
        let err = Math.random() < 0.5 ? true : false;
        if(!err){
            cl(`Product Details Fetch Successfully!!!`)
            fetchReviews();
        }else{
            cl(`Something went wrong while fetching the Product Details!!!`)
        }
    }, 700)
}

function fetchReviews(){
    // API Call >> Async js(non-blocking)
    setTimeout(() => {
        let err = Math.random() < 0.5 ? true : false;
        if(!err){
            cl(`Product Reviews Fetch Successfully!!!`)
        }else{
            cl(`Something went wrong while fetching the Product Reviews!!!`)
        }
    }, 500)
}

fetchProdId();