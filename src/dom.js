import "./style.css";

const dom = (function () {
  const pageMaker = function () {
    const container = document.querySelector(".container");
    formMaker(container);
    emailMaker();
    zipMaker();
    btnMaker();
  };

  const formMaker = function (container) {
    const form = document.createElement("form");
    form.classList.add("form");
    form.setAttribute("novalidate", "true");
    container.appendChild(form);
  };

  const emailMaker = function () {
    const form = document.querySelector(".form");
    const email = document.createElement("input");
    email.type = "email";
    email.setAttribute("novalidate", "true");
    email.placeholder = "bob@job.com";
    email.name = "email";
    email.classList.add("input");
    email.id = "email"
    form.appendChild(email);
  };

  const zipMaker = function () {
    const form = document.querySelector(".form");
    const zip = document.createElement("input");
    zip.placeholder = "84232";
    zip.name = "zip";
    zip.type = "text";
    zip.setAttribute("novalidate", "true");
    zip.classList.add("input");
    zip.id = "zip"
    form.appendChild(zip);
  };
  const btnMaker = function (container) {
    const form = document.querySelector(".form");
    const btn = document.createElement("button");
    btn.textContent = "Submit";
    btn.type = "text";
    btn.classList.add("btn");
    form.appendChild(btn);
  };

  return { pageMaker, formMaker, emailMaker, zipMaker, btnMaker };
})();

export default dom;
