const scriptURL = 'https://script.google.com/macros/s/AKfycbyQpWTaqEfZZ4TtHVmBbIsLWuirCbInT1gXaXkd1wLSw5KLpCXKXltVQf8SJc889hre/exec'
  const form = document.forms['submit-to-google-sheet']
  const msg = document.getElementById('msg')

  form.addEventListener('submit', e => {
    e.preventDefault()
    fetch(scriptURL, { method: 'POST', body: new FormData(form)})
      .then(response => {
        msg.innerHTML = "Your Message has been sent successfully!"
        setTimeout(function(){
            msg.innerHTML = " "
        },10000)
        form.reset()
      })
      .catch(error => console.error('Error!', error.message))
  })