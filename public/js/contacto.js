/**
 *
 * Se crea clase para home
 *
 * @author Alexander Aceves <hola@aaceves.com>
 * @version 1.0.0
 * 
*/
class Contacto {

  constructor() {



  }

  contactoEventos() {

    $('#contactoForm').submit(function (e) {
      e.preventDefault();

      axios({
        method: 'post',
        url: `${URL_API}/contacto`,
        data: $('#contactoForm').serialize()
      }).then(res => {
        document.getElementById("contactoForm").reset(); 
        $('.contiene-notificaciones-contacto').html(`<div class="alert alert-success" role="alert">Mensaje enviado correctamente, pronto pondremos en contacto.</div>`)
      })

    });
  }
}