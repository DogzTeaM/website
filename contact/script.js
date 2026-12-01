function message() {
  let name = document.getElementById("name").value;
  let message = document.getElementById("message").value;

  const webhook =
"";
  const contents = `Name: ${name}\nMessage: ${message}`;
  const request = new XMLHttpRequest();
  request.open("POST", webhook);
  request.setRequestHeader('Content-type', 'application/json');
  const params = {
    content: contents
  }
  request.send(JSON.stringify(params));

}




