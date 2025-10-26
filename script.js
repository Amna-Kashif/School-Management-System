document.getElementById("admission-form").addEventListener("submit", function (e) {
  e.preventDefault();

  Swal.fire({
    title: 'Thank you for applying!',
    text: 'Please prepare for your admission test. You will receive further information via email.',
    icon: 'success',
    confirmButtonColor: '#fdb44a'
  });

  this.reset();
});
