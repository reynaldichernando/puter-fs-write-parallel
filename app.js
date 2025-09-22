document.addEventListener("DOMContentLoaded", function () {
  const usernameButton = document.getElementById("login");
  const usernameSpan = document.getElementById("username");

  function getUser() {
    puter.auth.getUser().then((user) => {
      usernameSpan.textContent = user.username;
      usernameButton.style.display = "none";
    });
  }

  getUser();

  usernameButton.addEventListener("click", function () {
    puter.auth.signIn().then((signedIn) => {
      if (signedIn) getUser();
    });
  });

  const writeButton = document.getElementById("write");
  writeButton.addEventListener("click", function () {
    const numbers = Array.from({ length: 50 }, (_, i) => i);

    const writePromises = numbers.map((number) => {
      const path = `testfolder1/${number}.txt`;
      const data = number.toString();

      console.log(`Writing to ${path}`);

      return puter.fs.write(path, data, {
        createMissingParents: true,
      });
    });

    Promise.all(writePromises)
      .then((results) => {
        console.log("All files written successfully");
        console.log(`Wrote ${results.length} files`);
      })
      .catch((error) => {
        console.error("Error writing files:", error);
      });
  });

  const clearButton = document.getElementById("clear");
  clearButton.addEventListener("click", function () {
    puter.fs.delete("testfolder1");
  });
});
