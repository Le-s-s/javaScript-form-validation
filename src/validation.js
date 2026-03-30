const validator = (function(){
    const validCheck = function(element){

        if(element.name === "email"){
            email(element);
        }
        if(element.name === "zip"){
            zip(element)
        }    

    }

    const email = function(element){
        alert(element.value)
        return true
    }

    const zip = function(element){
        return false
    }
    return {validCheck,email,zip};
})();

export default validator;