/**
 *
 * Se crea clase de Productos
 *
 * @author Alexander Aceves <hola@aaceves.com>
 * @version 1.0.0
 * 
*/
class Pago {

  async pagoEventos() {

    $('.header-cart').hide();

    this.carritoResumen();

    this.payPal();

    $('#formularioPago').submit(function (e) {

      e.preventDefault();

      axios({
        method: 'post',
        url: `${URL_API}/compras/create`,
        data: $('#formularioPago').serialize()
      });
    });

  }

  async carritoResumen() {

    var carritoResumen = JSON.parse(localStorage.getItem('carritoResumen') || []) || [];

    var subtotal = 0;
    for (let index = 0; index < carritoResumen.length; index++) {

      const item = carritoResumen[index];

      if (item.promocion != null) {
      
        var porcentajeDescuento = parseFloat((item.pro_precio * item.promocion.prom_descuento) / 100);
        var precioConDescuento = parseFloat(item.pro_precio - porcentajeDescuento);
        
        item.pro_precio = precioConDescuento; 

        subtotal += Number(parseFloat(precioConDescuento * item.pro_cantidad));
      } else {
        subtotal += Number(parseFloat(item.pro_precio * item.pro_cantidad));
      }

      $('#contiene-productos-resumen').append(`
        <div class="media">
          
          <input type="hidden" name="resumen[${index}][com_res_cantidad]" value="${item.pro_cantidad}">
          <input type="hidden" name="resumen[${index}][com_res_clave]" value="${item.pro_clave}">
          <input type="hidden" name="resumen[${index}][com_res_clave_alterna]" value="${item.pro_clave_alterna}">
          <input type="hidden" name="resumen[${index}][com_res_descripcion]" value="${item.pro_descripcion}">
          <input type="hidden" name="resumen[${index}][com_res_precio]" value="${item.pro_precio}">

          <p class="pull-right item-price">$ ${numberFormat(item.pro_precio)}</p>
          <div class="media-body">
            <h4 class="media-heading item-title titulo-de-producto-en-resumen">
              <a href="/producto/${item.pro_id}">${item.pro_descripcion}</a>
            </h4>
          </div>
        </div>
      `);
    }

    $('.summary-total').html(`$ ${numberFormat(subtotal)}`);
    $('.summary-total-input').val(numberFormat(subtotal));

  }

  async payPal() {

    var paypalActions;

    paypal.Button.render({

      // Configure environment
      env: 'production',
      client: {
        sandbox: 'AfX7S1PnD5llnQnBZV2ifrMinyNN1993lbwG7P0h6g1mOpse6wyMI9rVFfV1g96J_aAjTbXVN8FFd91X',
        production: 'AXaEv_mdqR6syoJHjELmi0xetI-Iymg-g1nbujI2MiDmQicBlQ0t4bWe1wMgtUTLl26KI5ddgi2aj2zh'
      },

      // Customize button (optional)
      locale: 'es_MX',
      style: {
        // layout: 'horizontal',
        size: 'medium',
        color: 'silver',
        tagline: false,
      },

      // Enable Pay Now checkout flow (optional)
      commit: true,

      validate: function (actions) {
        actions.disable(); // Allow for validation in onClick()
        paypalActions = actions; // Save for later enable()/disable() calls
      },

      // onClick is called when the button is clicked
      onClick: function (data, actions) {

        $('.required').each(function (index, input) {
          if (input.value == '') {
            $('.contiene-notificaciones').html(`
              <div class="alert alert-warning alert-dismissible" role="alert">
                <button type="button" class="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                <strong>Ups!</strong> Es necesario llenar todos los campos requeridos (*)
              </div>
            `)
            return false;
          }
        });

        paypalActions.enable();

      },

      // Set up a payment
      payment: function (data, actions) {

        var total = $('.summary-total-input').val();

        var name = $('#nombre').val();
        var line1 = $('#direccion').val();
        var city = $('#ciudad').val();
        var postal_code = $('#codigo_postal').val();
        var phone = $('#telefono').val();
        var state = $('#estado').val();

        return actions.payment.create({
          transactions: [{
            amount: {
              total: total,
              currency: 'MXN',
            },
            item_list: {
              shipping_address: {
                recipient_name: name,
                line1: line1,
                city: city,
                country_code: 'MX',
                postal_code: postal_code,
                phone: phone,
                state: state
              }
            }
          }],
        });
      },

      // Execute the payment
      onAuthorize: function (data, actions) {
        return actions.payment.execute().then(function () {

          axios({
            method: 'post',
            url: `${URL_API}/compras/create`,
            data: $('#formularioPago').serialize()
          }).then(res => {
            console.log(res)
            // Show a confirmation message to the buyer
            $('.contiene-notificaciones').html(``)

            localStorage.removeItem('carritoResumen');

            window.location.href = '/pago/completo';
          })

        });
      }
    }, '#paypal-button-container');

  }

}