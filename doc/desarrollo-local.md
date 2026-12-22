# Ejecutar la web en local

## Requisitos

- Git.
- Ruby. La combinación comprobada para este proyecto es Ruby 3.1.2 x64 UCRT y Bundler 2.3.26.
- En Windows, instala Ruby desde [RubyInstaller](https://rubyinstaller.org/) con DevKit. Si el instalador lo solicita, completa la instalación de MSYS2/DevKit.

No hace falta instalar Node.js ni npm. Las dependencias de Jekyll se instalan con Bundler usando `Gemfile` y `Gemfile.lock`.

## Instalación inicial

Abre PowerShell y clona el repositorio:

```powershell
git clone https://github.com/akorcheas/akorcheas.github.io.git
Set-Location .\akorcheas.github.io
```

Si ya tienes el repositorio, ve directamente a su carpeta con `Set-Location`.

Instala Bundler y las dependencias del proyecto:

```powershell
gem install bundler -v 2.3.26
bundle _2.3.26_ install
```

## Iniciar el servidor local

Desde la carpeta del repositorio:

```powershell
bundle exec jekyll serve
```

Abre [http://127.0.0.1:4000](http://127.0.0.1:4000) en el navegador. Jekyll vuelve a generar el sitio al detectar cambios en los archivos.

Para detener el servidor, vuelve a PowerShell y pulsa **Ctrl+C**.

## Generar el sitio sin iniciar el servidor

```powershell
bundle exec jekyll build
```

El sitio generado queda en `_site`; es una salida de compilación y no se deben editar directamente sus archivos.

## Notas

- Ejecuta Jekyll con `bundle exec` para usar las versiones definidas por el proyecto.
- `Gemfile.lock` se generó para Windows (`x64-mingw-ucrt`). En macOS o Linux puede ser necesario que Bundler resuelva la plataforma de ese sistema; revisa cualquier cambio en `Gemfile.lock` antes de confirmarlo en Git.
