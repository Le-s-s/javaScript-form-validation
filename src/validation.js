const validator = (function () {
  const validCheck = function (element) {
    if (element.name === "email") {
      return email(element);
    }
    if (element.name === "zip") {
      return zip(element);
    }
    return false; // explicit fallback
  };

  const email = function (element) {
    if (!element || typeof element.value !== "string") return false;

    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (regex.test(element.value)) {
      return true;
    }
    return false;
  };

  const zip = function (element) {
    if (!element || typeof element.value !== "string") return false;
    const regex = /^[0-9]{5}(?:-[0-9]{4})?$/;
    if (regex.test(element.value)) {
      return true;
    }
    return false;
  };
  return { validCheck, email, zip };
})();

export default validator;
