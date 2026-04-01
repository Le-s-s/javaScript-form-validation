const validator = (function () {
  const validCheck = function (element) {
    if (element.name === "email") {
      return email(element);
    }
    if (element.name === "zip") {
      return zip(element);
    }
    return false;
  };

  const email = function (element) {
    if (!element || typeof element.value !== "string") return false;
    const box = document.getElementById("zip");
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (regex.test(element.value)) {
      box.setCustomValidity("");
      return true;
    }
    box.setCustomValidity("Please enter a proper email address.");
    return false;
  };

  const zip = function (element) {
    if (!element || typeof element.value !== "string") return false;
    const regex = /^[0-9]{5}(?:-[0-9]{4})?$/;
    if (regex.test(element.value)) {
      box.setCustomValidity("");
      return true;
    }
    box.setCustomValidity("5 Digits.");
    return false;
  };
  return { validCheck, email, zip };
})();

export default validator;
