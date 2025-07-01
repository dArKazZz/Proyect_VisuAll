$(function () {

    $('#btnDescargarResumen').click(function () {
        descargar();
    });

    function descargar() {
        const resumen = JSON.parse(localStorage.getItem('resumenPago'));

        let detalleProductos = "";

        // Iterar sobre el array de productos
        if (resumen.productos && resumen.productos.length > 0) {
            resumen.productos.forEach(function (prod, i) {
                detalleProductos += `Producto ${i + 1}:\n`;
                detalleProductos += `Nombre: ${prod.nombre}\n`;
                detalleProductos += `Marca: ${prod.marca}\n`;
                detalleProductos += `Cantidad: ${prod.cantidad}\n`;
                detalleProductos += `Precio: S/${prod.precio.toFixed(2)}\n`;
                detalleProductos += `--------------------------------------\n`;
            });
        }

        // Construir el texto final
        var texto = `
==========================================================
====================== RESUMEN PAGO ======================
==========================================================

Fecha: ${resumen.fecha}

==========================================================
=========== Detalle de compra ===========

${detalleProductos}

==========================================================
=========== Detalle de pago ===========

Subtotal: S/${(resumen.subtotal || 0).toFixed(2)}
IGV (18%): S/${(resumen.igv || 0).toFixed(2)}
Envío: S/${(resumen.envio || 0).toFixed(2)}
Total: S/${(resumen.total || 0).toFixed(2)}






Esperamos que vuelvas
VisuALL S.A.C. ® 2025 

==========================================================
`;

        // Crear blob y enlace de descarga
        var blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = "reporte_pago.txt";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
});
