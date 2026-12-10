# Verificación de los QR de la tienda (N-02) — 2026-12-10

Método 1: decodificación con OpenCV (QRCodeDetector) sobre el SVG renderizado a PNG con fondo blanco.
Método 2: decodificación con ZXing (zxing-cpp), implementación independiente de OpenCV.
Nota: una primera pasada falló por renderizar el SVG con fondo transparente (módulos negros sobre negro); corregido el render, ambos decodificadores leen el contenido exacto.

## qr-tron.svg
- SHA-256 del archivo: `b0d4fc5c5887daef48099eaff0bae7ac62f88c57dff47d1a1b3df3ef7bc72072`
- Contenido esperado: `TUhbkE4As39aggTegU2Y9d6conJYq7yAMe`
- Método 1 (OpenCV): OK
- Método 2 (ZXing): OK

## qr-evm.svg
- SHA-256 del archivo: `90ea2e9835760ab1406be362180bfb19082c2851b2f59df1c22f7e72cf57acec`
- Contenido esperado: `0xCd76b86F959A00a3D87a87c64f87C14FFd096201`
- Método 1 (OpenCV): OK
- Método 2 (ZXing): OK

**Veredicto: QR CORRECTOS — dos decodificadores independientes leen exactamente las direcciones publicadas.**