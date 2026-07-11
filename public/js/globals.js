function numberFormat(amount, decimals = 2) {

  amount += '';
  amount = parseFloat(amount.replace(/[^0-9\.]/g, ''));

  decimals = decimals || 0;

  if (isNaN(amount) || amount === 0)
    return parseFloat(0).toFixed(decimals);

  amount = '' + amount.toFixed(decimals);

  var amount_parts = amount.split('.'),
    regexp = /(\d+)(\d{3})/;

  while (regexp.test(amount_parts[0]))
    amount_parts[0] = amount_parts[0].replace(regexp, '$1' + ',' + '$2');

  return amount_parts.join('.').replace(',', '');
}

function formatRepo(repo) {

  if (repo.loading) {
    return repo.text;
  }

  var $container = $(`<div class="select2-result-repository clearfix">
                        <div class="select2-result-repository__avatar">
                          <img src="data:image/png;base64,${repo.imagen}" style="width: 80%;">
                        </div>
                        <div class="select2-result-repository__description"></div>
                        </div>
                      </div>`)

  $container.find(".select2-result-repository__description").text(repo.text);

  return $container;
}

function formatRepoSelection(repo) {
  return repo.full_name || repo.text;
}

async function deleteProductoCarrito(data) {

  var carritoResumen = JSON.parse(localStorage.getItem('carritoResumen')) || [];
  var nuevoCarritoResumen = [];

  carritoResumen.forEach((item, index) => {
    if (data != item.pro_id) {
      nuevoCarritoResumen.push(item)
    }
  });

  localStorage.setItem('carritoResumen', JSON.stringify(nuevoCarritoResumen));

  $('.cart-items-innering').html('');

  new Pagina().carritoResumen();

}

async function productoCarrito(data) {

  var producto = await axios(`${URL_API}/producto?producto_id=${data}`);

  // Se obtiene el array de localstorage
  var carritoResumen = JSON.parse(localStorage.getItem('carritoResumen')) || [];

  // se agrega cantidad
  producto.data.row.pro_cantidad = $('.qty').val() || 1;

  // comprueba que el producto no este agrgado
  if (carritoResumen.find(item => item.pro_id === data) != undefined) {
    return;
  }

  // Guardo objeto nuevo
  carritoResumen.push(producto.data.row)

  // Guardo el objeto como un string
  localStorage.setItem('carritoResumen', JSON.stringify(carritoResumen));

  var { pro_id, pro_precio, pro_id, pro_descripcion, promocion } = producto.data.row;

  var precio = 0;

  if (promocion != null) {
    var porcentajeDescuento = parseFloat((pro_precio * promocion.prom_descuento) / 100);
    var precioConDescuento = parseFloat(pro_precio - porcentajeDescuento);
    precio = precioConDescuento;
  } else {
    precio = pro_precio
  }

  // imprimir en pantalla
  $('.cart-items-innering').append(`<div class="media media_productos_en_resumen">
                                      <a class="pull-left" href="/producto/${pro_id}"></a>
                                      <p class="pull-right item-price ">$ ${numberFormat(precio)}</p>
                                      <div class="media-body body_productos_en_resumen">
                                        <h4 class="media-heading item-title"><a href="/producto/${pro_id}">${pro_descripcion}</a></h4>
                                      </div>
                                      <div class="content_delete_producto_en_resumen animated" onclick="deleteProductoCarrito(${pro_id})">
                                        <i class="fa fa-trash" aria-hidden="true"></i>
                                      <div>
                                    </div>`);

  var subtotal = 0;
  for (let index = 0; index < carritoResumen.length; index++) {
    const item = carritoResumen[index];
    if (item.promocion != null) {
      
      var porcentajeDescuento = parseFloat((item.pro_precio * item.promocion.prom_descuento) / 100);
      var precioConDescuento = parseFloat(item.pro_precio - porcentajeDescuento);

      subtotal += Number(parseFloat(precioConDescuento * item.pro_cantidad));
    } else {
      subtotal += Number(parseFloat(item.pro_precio * item.pro_cantidad));
    }
  }
  $('.summary-subtotal').html(`$ ${numberFormat(subtotal)}`);

  $('.cantidad_productos_en_resumen').html(`${carritoResumen.length}`);
  $('.subtotal_productos_en_resumen').html(`${numberFormat(subtotal)}`);

  $(`.notifiacion-carrito-${pro_id}`).html('<small>Producto agregado correctamente, ir a <a href="/pago">carrito</a></small>')


}