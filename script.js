(function () {
  const getcat = document.getElementById("load-categories");
  const getjoke = document.getElementById("load-joke");
  const res = document.getElementById("result");

  getcat.addEventListener("click", async function () {
    const response = await fetch(
      `http://localhost:3000/jokebook/categories`
    );
    if (response.ok === true) {
      const result = await response.json();
      res.innerHTML = result;
    } else {
      res.innerHTML = "WYSTĄPIŁ BŁĄD " + response.status;
    }
  });

  getjoke.addEventListener("click", async function () {
    const response = await fetch(
      `http://localhost:3000/jokebook/joke`
    );
    if (response.ok === true) {
      const result = await response.json();
      res.innerHTML = result.joke + "<br>" + result.response;
    } else {
      res.innerHTML = "WYSTĄPIŁ BŁĄD " + response.status;
    }
  });
})();