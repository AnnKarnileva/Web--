 const form = document.getElementById('orderForm');
    const toast = new bootstrap.Toast(document.getElementById('successToast'));

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      let ok = true;
      form.querySelectorAll('input').forEach(function (input) {
        const valid = input.checkValidity();
        input.classList.toggle('is-invalid', !valid);
        if (!valid) ok = false;
      });

      if (!ok) {
        form.querySelector('.is-invalid').focus();
        return;
      }

      toast.show();
    });

    form.addEventListener('input', function (e) {
      if (e.target.classList.contains('is-invalid') && e.target.checkValidity()) {
        e.target.classList.remove('is-invalid');
      }
    });