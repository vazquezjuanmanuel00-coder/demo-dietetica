# DIETETICSJU — catálogo online

Tienda publicada en Vercel: https://demo-dietetica.vercel.app
Panel de la dueña: https://demo-dietetica.vercel.app/admin

Cada cambio que se sube a la rama `main` se publica solo en Vercel.

## Cómo funciona
- `index.html`: la tienda. Lee productos, categorías y datos del local de Supabase.
  Si la base no responde, muestra lo último que vio ese navegador.
- `admin/index.html`: panel con usuario y contraseña. Productos, precios, stock,
  fotos, categorías y datos del local.
- Supabase: proyecto `zaghzmjezcxjgkyhofvu` (organización "dietetica cañuelas", plan Free).
  Tablas `productos`, `rubros`, `config`, `admins`; fotos en el bucket `fotos`.

## Habilitar a alguien en el panel
Agregar su mail a la tabla `admins` (SQL editor de Supabase):

    insert into public.admins (email) values ('mail@ejemplo.com');

Después esa persona entra a /admin, toca "Es mi primera vez" y crea su contraseña.
