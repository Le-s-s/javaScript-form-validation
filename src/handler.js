import dom from "./dom.js"
import validator from "./validation.js"


const handler = (function(){
    const createPage = function(){
        dom.pageMaker();
        inputListener();

    }

    const checkValid = function(element){
        const validity = validator.validCheck(element);
        if (validity === true){
            element.isValid
            element.setAtrribute("valid","true");
        }
    }

    const inputListener = function(){
        const inputs = document.querySelectorAll(".input")
        inputs.forEach(element => {
            element.addEventListener('change', (event) => {
                checkValid(element)
            });
        });

    }
    return{createPage}
})();

export default handler;