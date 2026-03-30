import dom from "./dom.js"
import validator from "./validation.js"


const handler = (function(){
    const createPage = function(){
        dom.pageMaker();
        inputListener();

    }

    const checkValid = function(element){
        const isValid = validator.validCheck(element);
        element.classList.toggle("valid", isValid);
        element.classList.toggle("invalid", !isValid);
    }

    const inputListener = function(){
        const inputs = document.querySelectorAll(".input")
        inputs.forEach(element => {
            element.addEventListener('input', (event) => {
            checkValid(event.target);
            });
        });

    }
    return{createPage,checkValid,inputListener}
})();

export default handler;