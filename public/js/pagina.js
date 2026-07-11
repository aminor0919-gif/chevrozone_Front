/**
 *
 * Se crea clase de Productos
 *
 * @author Alexander Aceves <hola@aaceves.com>
 * @version 1.0.0
 * 
*/
class Pagina {

  async paginaEventos() {

    this.carritoResumen();

    $('#boletin').submit(function (e) {
      e.preventDefault();

      axios({
        method: 'post',
        url: `${URL_API}/boletin`,
        data: $('#boletin').serialize()
      }).then(res => {
        document.getElementById("boletin").reset(); 
        $('.contiene-notificaciones-boletin').html(`<div class="alert alert-success" style="padding: 0px; background: none; border: none;" role="alert">Gracias!</div>`)
      })

    })

  }

  async carritoResumen() {

    var carritoResumen = JSON.parse(localStorage.getItem('carritoResumen')) || [];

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

      $('.cart-items-innering').append(`<div class="media media_productos_en_resumen">
                                          <a class="pull-left" href="/producto/${item.pro_id}"></a>
                                          <p class="pull-right item-price ">$ ${numberFormat(item.pro_precio)}</p>
                                          <div class="media-body body_productos_en_resumen">
                                            <h4 class="media-heading item-title"><a href="/producto/${item.pro_id}">${item.pro_descripcion}</a></h4>
                                          </div>
                                          <div class="content_delete_producto_en_resumen animated" onclick="deleteProductoCarrito(${item.pro_id})">
                                            <i class="fa fa-trash" aria-hidden="true"></i>
                                          <div>
                                        </div>`);
    }
    $('.summary-subtotal').html(`$ ${numberFormat(subtotal)}`);

    $('.cantidad_productos_en_resumen').html(`${carritoResumen.length}`);
    $('.subtotal_productos_en_resumen').html(`${numberFormat(subtotal)}`);
  }

}