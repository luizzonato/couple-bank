// Personalização do app. Edite este arquivo (e só ele) para deixar o app com a sua cara.
export const appConfig = {
  // Nome mostrado na capa, no título da aba e na página Sobre.
  // (O nome do ícone no celular fica em public/manifest.webmanifest.)
  name: 'Couple Bank',

  // Capa com arte própria (opcional). Coloque as imagens em public/img/ e informe os caminhos.
  //   app: arte vertical (celular), com proporção 9:16
  //   desktop: arte horizontal (computador), com proporção 4:3 ou 16:9
  // Deixe null para usar a capa padrão (degradê com o nome do app).
  cover: null, // { app: '/img/capa-app.jpg', desktop: '/img/capa-desktop.jpg' }

  // Marca do menu lateral com imagens próprias (opcional).
  //   name: imagem larga com o nome (menu aberto)   letter: imagem quadrada com a inicial (menu recolhido)
  // Deixe null para usar o visual padrão (inicial + primeiro nome de cada pessoa).
  brand: null,
  // brand: {
  //   owner:   { name: '/img/nome-voce.jpg',  letter: '/img/letra-voce.jpg' },
  //   partner: { name: '/img/nome-par.jpg',   letter: '/img/letra-par.jpg' },
  // },
};
